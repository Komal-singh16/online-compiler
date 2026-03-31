import React from 'react';
import { Play, Download, Share2, RefreshCw, Settings, Copy, Sun, Moon, Trash2 } from 'lucide-react';
import { NovaLogo } from './NovaLogo';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  onRun: () => void;
  isLoading: boolean;
  onCopy: () => void;
  onDownload: () => void;
  onShare: () => void;
  onReset: () => void;
  onClear: () => void;
  onOpenSettings: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Header = ({ 
  language, onLanguageChange, onRun, isLoading, 
  onCopy, onDownload, onShare, onReset, onClear, onOpenSettings,
  isDarkMode, onToggleTheme
}: HeaderProps) => {
  return (
    <div className="header glass-panel">
      <div className="brand">
        <NovaLogo size={28} />
        <span style={{ 
          background: 'linear-gradient(to right, #818cf8, #38bdf8)', 
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 800
        }}>NovaIDE</span>
      </div>
      
      <div className="controls">
        <LanguageSelector language={language} onLanguageChange={onLanguageChange} />

        <div className="divider" />

        <button className="icon-btn" onClick={onToggleTheme} title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-btn" onClick={onClear} title="Clear Code">
          <Trash2 size={18} />
        </button>
        <button className="icon-btn" onClick={onReset} title="Reset to Default">
          <RefreshCw size={18} />
        </button>
        <button className="icon-btn" onClick={onCopy} title="Copy Code">
          <Copy size={18} />
        </button>
        <button className="icon-btn" onClick={onDownload} title="Download Source">
          <Download size={18} />
        </button>
        <button className="icon-btn" onClick={onShare} title="Share Link">
          <Share2 size={18} />
        </button>
        <button className="icon-btn" onClick={onOpenSettings} title="Settings">
          <Settings size={18} />
        </button>

        <div className="divider" />

        <button 
          className="btn-primary" 
          onClick={onRun} 
          disabled={isLoading}
          title="Run Code (Ctrl + Enter)"
        >
          {isLoading ? (
            <div className="loading-dot" style={{ background: '#000', animationDirection: 'reverse' }} />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
          {isLoading ? 'Running...' : 'Run Code'}
        </button>
      </div>
    </div>
  );
};
