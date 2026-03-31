import React from 'react';
import { Settings, X } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: string;
  setTheme: (theme: string) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  keymap: string;
  setKeymap: (keymap: string) => void;
}

export const SettingsModal = ({
  isOpen, onClose, theme, setTheme, fontSize, setFontSize, keymap, setKeymap
}: SettingsModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={18} />
            <h2>Editor Settings</h2>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        
        <div className="modal-body">
          <div className="setting-group">
            <label>Editor Theme</label>
            <select 
              className="select-modern full-width"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="vs-dark">Visual Studio Dark</option>
              <option value="light">Visual Studio Light</option>
              <option value="hc-black">High Contrast Black</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Editor Keymap</label>
            <select 
              className="select-modern full-width"
              value={keymap}
              onChange={(e) => setKeymap(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="vim">Vim Mode</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Font Size: {fontSize}px</label>
            <input 
              type="range" 
              className="slider"
              min="12" 
              max="24" 
              value={fontSize} 
              onChange={(e) => setFontSize(Number(e.target.value))} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
