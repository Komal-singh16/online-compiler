import { Editor } from '@monaco-editor/react';

interface CodeEditorProps {
  language: string;
  value: string;
  onChange: (value: string | undefined) => void;
  theme?: string;
  fontSize?: number;
}

export const CodeEditor = ({ language, value, onChange, theme = 'vs-dark', fontSize = 14 }: CodeEditorProps) => {
  return (
    <div className="editor-wrapper">
      <Editor
        height="100%"
        language={language}
        value={value}
        theme={theme}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: fontSize,
          fontFamily: 'JetBrains Mono, monospace',
          fontLigatures: true,
          cursorBlinking: 'smooth',
          smoothScrolling: true,
          contextmenu: true,
          padding: { top: 16 },
        }}
        loading={
          <div style={{ padding: '20px', color: 'var(--text-muted)' }}>
            Loading Editor...
          </div>
        }
      />
    </div>
  );
};
