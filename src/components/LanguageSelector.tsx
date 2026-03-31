import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Code2 } from 'lucide-react';
import { LANGUAGE_MAPPING, LANGUAGE_ICONS } from '../constants';

interface LanguageSelectorProps {
  language: string;
  onLanguageChange: (lang: string) => void;
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

export const LanguageSelector = ({ language, onLanguageChange }: LanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentIcon = LANGUAGE_ICONS[language];
  const displayLang = language.charAt(0).toUpperCase() + language.slice(1);

  return (
    <div className="language-selector" ref={dropdownRef}>
      <button 
        className="selector-button" 
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {currentIcon ? (
            <img src={`${DEVICON_BASE}${currentIcon}`} alt={language} width="16" height="16" />
          ) : (
            <Code2 size={16} />
          )}
          <span style={{ fontWeight: 600 }}>{displayLang}</span>
        </div>
        <ChevronDown size={14} className={`chevron ${isOpen ? 'open' : ''}`} />
      </button>

      {isOpen && (
        <ul className="selector-dropdown" role="listbox">
          {Object.keys(LANGUAGE_MAPPING).map((lang) => {
            const iconPath = LANGUAGE_ICONS[lang];
            const isSelected = language === lang;
            
            return (
              <li 
                key={lang} 
                role="option"
                aria-selected={isSelected}
                className={`selector-item ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onLanguageChange(lang);
                  setIsOpen(false);
                }}
              >
                {iconPath ? (
                  <img src={`${DEVICON_BASE}${iconPath}`} alt={lang} width="16" height="16" />
                ) : (
                  <Code2 size={16} />
                )}
                <span>{lang.charAt(0).toUpperCase() + lang.slice(1)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
