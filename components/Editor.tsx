import React from 'react';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  isDarkMode: boolean;
}

const Editor: React.FC<EditorProps> = ({ value, onChange, isDarkMode }) => {
  return (
    <div className={`
      flex flex-col h-full border-r transition-colors duration-300
      ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-gray-50 border-gray-200'}
    `}>
      <div className={`
        p-4 border-b text-sm font-semibold uppercase tracking-wider flex justify-between items-center
        ${isDarkMode ? 'border-slate-700 text-slate-400' : 'border-gray-200 text-gray-500'}
      `}>
        <span>Editor (Markdown)</span>
        <span className="text-xs font-normal opacity-70">Supports **bold**, #headers</span>
      </div>
      <textarea
        className={`
          flex-1 w-full p-6 text-base font-mono resize-none outline-none leading-relaxed transition-colors
          ${isDarkMode ? 'bg-slate-800 text-gray-100 placeholder-slate-500' : 'bg-white text-gray-800 placeholder-gray-400'}
        `}
        placeholder="# Welcome to ProPrompter&#10;&#10;Type your script here or use the **AI button** to generate one..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
};

export default Editor;