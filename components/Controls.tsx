import React from 'react';
import { TeleprompterSettings } from '../types';
import { 
  Play, 
  Pause, 
  Type, 
  FlipHorizontal, 
  Moon, 
  Sun, 
  Zap,
  Maximize,
  Minimize
} from 'lucide-react';

interface ControlsProps {
  settings: TeleprompterSettings;
  updateSettings: (newSettings: Partial<TeleprompterSettings>) => void;
  toggleFullscreen: () => void;
  isFullscreen: boolean;
  openAIGenerator: () => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  settings, 
  updateSettings, 
  toggleFullscreen, 
  isFullscreen,
  openAIGenerator 
}) => {
  return (
    <div className={`
      fixed bottom-0 left-0 right-0 p-4 border-t z-50 transition-colors duration-300
      ${settings.isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-800'}
    `}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Playback Controls */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-center">
          <button
            onClick={() => updateSettings({ isPlaying: !settings.isPlaying })}
            className={`
              p-3 rounded-full flex items-center justify-center transition-all shadow-lg
              ${settings.isPlaying 
                ? 'bg-red-500 hover:bg-red-600 text-white' 
                : 'bg-emerald-500 hover:bg-emerald-600 text-white'}
            `}
            title="Spacebar to toggle"
          >
            {settings.isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>

          <div className="flex flex-col w-48">
            <div className="flex justify-between text-xs font-medium mb-1 opacity-70">
              <span>Speed</span>
              <span>{settings.speed}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={settings.speed}
              onChange={(e) => updateSettings({ speed: parseFloat(e.target.value) })}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        {/* Display Controls */}
        <div className="flex items-center gap-6 w-full lg:w-auto justify-center flex-wrap">
          
          <div className="flex items-center gap-2">
            <Type size={18} className="opacity-60" />
            <input
              type="range"
              min="12"
              max="100"
              value={settings.fontSize}
              onChange={(e) => updateSettings({ fontSize: parseInt(e.target.value) })}
              className="w-32 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <span className="text-xs font-mono w-8">{settings.fontSize}px</span>
          </div>

          <div className="h-8 w-px bg-gray-300 dark:bg-gray-700 mx-2 hidden sm:block"></div>

          <button
            onClick={() => updateSettings({ isMirrored: !settings.isMirrored })}
            className={`p-2 rounded-lg transition-colors ${settings.isMirrored ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-gray-100 dark:hover:bg-slate-800'}`}
            title="Mirror Text"
          >
            <FlipHorizontal size={20} />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Fullscreen"
          >
             {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>

          <button
            onClick={() => updateSettings({ isDarkMode: !settings.isDarkMode })}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Theme"
          >
            {settings.isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

           <div className="h-8 w-px bg-gray-300 dark:bg-gray-700 mx-2 hidden sm:block"></div>

           <button
            onClick={openAIGenerator}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg hover:from-violet-700 hover:to-indigo-700 shadow-md transition-all font-medium text-sm"
          >
            <Zap size={16} />
            <span className="hidden sm:inline">AI Script</span>
          </button>

        </div>
      </div>
    </div>
  );
};

export default Controls;