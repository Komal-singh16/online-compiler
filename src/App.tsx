import { useState, useCallback, useEffect } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { OutputConsole } from './components/OutputConsole';
import { SettingsModal } from './components/SettingsModal';
import { executeCode } from './api';
import type { ExecuteResult } from './api';
import { LANGUAGE_VERSIONS, LANGUAGE_MAPPING, CODE_SNIPPETS } from './constants';
import './App.css';

function App() {
  const [language, setLanguage] = useState<string>('javascript');
  const [code, setCode] = useState<string>(CODE_SNIPPETS['javascript']);
  const [stdin, setStdin] = useState<string>('');
  const [output, setOutput] = useState<ExecuteResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [theme, setTheme] = useState('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  const [keymap, setKeymap] = useState('default');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [fullscreenLayout, setFullscreenLayout] = useState<'editor' | 'terminal' | null>(null);

  useEffect(() => {
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    setTheme(isDarkMode ? 'vs-dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => setIsDarkMode(prev => !prev), []);
  const toggleFullscreen = useCallback((pane: 'editor' | 'terminal') => {
    setFullscreenLayout(prev => prev === pane ? null : pane);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedCode = params.get('code');
    const sharedLang = params.get('lang');
    
    if (sharedLang && LANGUAGE_MAPPING[sharedLang]) {
      setLanguage(sharedLang);
    }
    
    if (sharedCode) {
      try {
        setCode(atob(sharedCode));
      } catch (e) {
        console.error('Failed to decode shared code fragment.');
      }
    }
  }, []);

  const handleLanguageChange = useCallback((newLang: string) => {
    setLanguage(newLang);
    setCode(CODE_SNIPPETS[newLang] || '');
    setOutput(null); // Clear output on language switch
  }, []);

  const handleRun = useCallback(async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    setOutput(null);

    const apiLang = LANGUAGE_MAPPING[language] || language;
    const version = LANGUAGE_VERSIONS[language] || '*';

    const result = await executeCode(apiLang, version, code, stdin);
    
    setOutput(result);
    setIsLoading(false);
  }, [code, language, stdin]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    showToast('Code copied to clipboard!');
  }, [code, showToast]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `source_${language}.txt`; 
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [code, language]);

  const handleShare = useCallback(() => {
    const encoded = btoa(code);
    const url = `${window.location.origin}${window.location.pathname}?lang=${language}&code=${encoded}`;
    navigator.clipboard.writeText(url);
    showToast('Shareable URL copied to clipboard!');
  }, [code, language, showToast]);

  const handleReset = useCallback(() => {
    if (window.confirm('Are you sure you want to reset your code to default?')) {
      setCode(CODE_SNIPPETS[language] || '');
      setOutput(null);
    }
  }, [language]);

  // Global hotkey for running code
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRun]);

  const handleClear = useCallback(() => {
    setCode('');
    setOutput(null);
  }, []);

  return (
    <div className="app-container">
      <Header 
        language={language}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        isLoading={isLoading}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onShare={handleShare}
        onReset={handleReset}
        onClear={handleClear}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />
      
      <div className="main-content">
        <div 
          className="editor-section glass-panel"
          style={{ display: fullscreenLayout === 'terminal' ? 'none' : 'flex' }}
        >
          <div className="editor-header">
            <span>{language.toUpperCase()} EDITOR</span>
            <button 
              className="icon-btn-small" 
              onClick={() => toggleFullscreen('editor')} 
              title={fullscreenLayout === 'editor' ? "Restore Down" : "Maximize"}
            >
              {fullscreenLayout === 'editor' ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>
          <CodeEditor 
            language={language}
            value={code}
            onChange={(val) => setCode(val || '')}
            theme={theme}
            fontSize={fontSize}
          />
        </div>

        <div 
          className="output-wrapper" 
          style={{ 
            display: fullscreenLayout === 'editor' ? 'none' : 'flex',
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <OutputConsole 
            output={output?.output || ''}
            error={output?.error}
            isError={!!output?.isError}
            time={output?.time}
            isLoading={isLoading}
            stdin={stdin}
            setStdin={setStdin}
            isFullscreen={fullscreenLayout === 'terminal'}
            onToggleFullscreen={() => toggleFullscreen('terminal')}
          />
        </div>
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        fontSize={fontSize}
        setFontSize={setFontSize}
        keymap={keymap}
        setKeymap={setKeymap}
      />

      {toastMessage && (
        <div className="toast-notification">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
