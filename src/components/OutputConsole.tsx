import React, { useState } from 'react';
import { Terminal, Activity, Clock, Keyboard, Maximize2, Minimize2 } from 'lucide-react';

interface OutputConsoleProps {
  output: string;
  error?: string;
  isError: boolean;
  time?: string;
  isLoading: boolean;
  stdin: string;
  setStdin: (val: string) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const OutputConsole = ({ 
  output, error, isError, time, isLoading, stdin, setStdin, isFullscreen, onToggleFullscreen
}: OutputConsoleProps) => {
  const [activeTab, setActiveTab] = useState<'output' | 'input'>('output');

  return (
    <div className="output-section glass-panel" style={{ flex: 1 }}>
      <div className="output-tabs" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex' }}>
          <button 
            className={`tab-btn ${activeTab === 'output' ? 'active' : ''}`}
            onClick={() => setActiveTab('output')}
          >
            <Terminal size={16} /> Output
          </button>
          <button 
            className={`tab-btn ${activeTab === 'input' ? 'active' : ''}`}
            onClick={() => setActiveTab('input')}
          >
            <Keyboard size={16} /> Input (stdin)
            {stdin.length > 0 && <span className="tab-badge">1</span>}
          </button>
        </div>
        <div style={{ paddingRight: '16px' }}>
          <button 
            className="icon-btn-small" 
            onClick={onToggleFullscreen} 
            title={isFullscreen ? "Restore Down" : "Maximize Terminal"}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      <div className="output-content">
        {activeTab === 'input' ? (
          <textarea
            className="stdin-textarea"
            placeholder="Type custom standard input separated by newlines..."
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            spellCheck={false}
          />
        ) : isLoading ? (
          <div className="output-empty">
            <div className="loading-dot" style={{ marginRight: '8px' }}></div>
            Executing your code on Judge0...
          </div>
        ) : output || error ? (
          <>
            <div className={`terminal-text ${isError ? 'output-error' : ''}`}>
              {output}
              {error}
            </div>
            {time && (
              <div className="metrics">
                <span className="metric">
                  <Activity size={14} color={isError ? "var(--error)" : "var(--success)"} /> 
                  Status: {isError ? 'Failed or Compilation Error' : 'Accepted'}
                </span>
                <span className="metric">
                  <Clock size={14} /> Time: {time}
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="output-empty">Click "Run Code" to compile and execute.</div>
        )}
      </div>
    </div>
  );
};
