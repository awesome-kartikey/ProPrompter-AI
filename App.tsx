import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TeleprompterSettings } from './types';
import Editor from './components/Editor';
import TeleprompterPreview from './components/TeleprompterPreview';
import Controls from './components/Controls';
import AIGenerator from './components/AIGenerator';

const DEFAULT_TEXT = `# Welcome to ProPrompter AI

**Space**: Play/Pause
**Up/Down**: Speed
**Plus/Minus**: Font Size

---

This is a professional teleprompter tool designed for creators. 

Use the **Editor** on the left to write your script using Markdown. 
The **Preview** on the right shows exactly what you'll see while recording.

Toggle **Mirror Mode** if you are using a beam-splitter glass.
`;

const App: React.FC = () => {
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [settings, setSettings] = useState<TeleprompterSettings>({
    speed: 2,
    fontSize: 48,
    isMirrored: false,
    isPlaying: false,
    isDarkMode: true,
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  
  const previewContainerRef = useRef<HTMLDivElement>(null);

  // Update Settings Helper
  const updateSettings = useCallback((newSettings: Partial<TeleprompterSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore shortcuts if focused on textarea or inputs
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          updateSettings({ isPlaying: !settings.isPlaying });
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSettings(prev => ({ ...prev, speed: Math.min(prev.speed + 0.5, 10) }));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSettings(prev => ({ ...prev, speed: Math.max(prev.speed - 0.5, 0) }));
          break;
        case 'Equal': // Plus key often requires shift, but '=' is the base key
        case 'NumpadAdd':
          if (e.shiftKey || e.code === 'NumpadAdd' || e.key === '+') {
             e.preventDefault();
             setSettings(prev => ({ ...prev, fontSize: Math.min(prev.fontSize + 2, 120) }));
          }
          break;
        case 'Minus':
        case 'NumpadSubtract':
          e.preventDefault();
          setSettings(prev => ({ ...prev, fontSize: Math.max(prev.fontSize - 2, 12) }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.isPlaying, updateSettings]);

  // Fullscreen Handler
  const toggleFullscreen = async () => {
    if (!previewContainerRef.current) return;

    if (!document.fullscreenElement) {
      try {
        await previewContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch (err) {
        console.error("Error attempting to enable fullscreen:", err);
      }
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Sync state if user exits fullscreen via ESC key
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Toggle Dark Mode on Body for global scrollbars/bg
  useEffect(() => {
    if (settings.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.isDarkMode]);

  return (
    <div className={`flex flex-col h-screen overflow-hidden ${settings.isDarkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      
      {/* Main Layout: Split Screen */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Left Panel: Editor (Hidden in fullscreen mode or on small mobile screens while playing) */}
        <div className={`
            w-full md:w-1/2 lg:w-2/5 h-full z-10 transition-all duration-300 ease-in-out
            ${isFullscreen ? 'hidden' : 'block'}
        `}>
          <Editor 
            value={text} 
            onChange={setText} 
            isDarkMode={settings.isDarkMode} 
          />
        </div>

        {/* Right Panel: Preview */}
        <div 
          ref={previewContainerRef}
          className={`
            h-full transition-all duration-300 relative
            ${isFullscreen ? 'w-full' : 'w-full md:w-1/2 lg:w-3/5'}
          `}
        >
           <TeleprompterPreview 
             text={text} 
             settings={settings} 
             isFullscreen={isFullscreen} 
           />
           
           {/* Floating Controls for Fullscreen Mode (Optional, usually Controls are outside) */}
           {/* In this design, Controls are sticky at bottom. If fullscreen element is the CONTAINER, controls might be hidden.
               So we typically fullscreen the WRAPPER of the preview. 
               However, if we fullscreen the specific DIV, the React controls outside it won't show.
               Strategy: We render the Controls INSIDE the preview container IF it is fullscreen, 
               OR we assume the user controls via keyboard in fullscreen.
               
               For better UX, we'll keep controls visible in non-fullscreen, and rely on keyboard for fullscreen 
               OR ensure the fullscreen target includes the controls. 
               
               Let's target the Preview div only for cleanliness, but add a specialized close button if needed.
               Actually, `previewContainerRef` wraps the Preview. 
           */}
           {isFullscreen && (
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-50 opacity-0 hover:opacity-100 transition-opacity bg-black/50 p-2 rounded-xl backdrop-blur-md">
                 <button 
                  onClick={toggleFullscreen}
                  className="px-4 py-2 bg-white text-black rounded-lg font-bold"
                 >
                   Exit Fullscreen
                 </button>
              </div>
           )}
        </div>
      </div>

      {/* Bottom Controls Bar (Visible when not in DOM fullscreen) */}
      {!isFullscreen && (
        <Controls 
          settings={settings} 
          updateSettings={updateSettings} 
          toggleFullscreen={toggleFullscreen}
          isFullscreen={isFullscreen}
          openAIGenerator={() => setIsAIModalOpen(true)}
        />
      )}

      {/* Bottom spacer for controls */}
      <div className={`${!isFullscreen ? 'h-[80px] lg:h-[90px]' : 'hidden'} shrink-0`} />

      <AIGenerator 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
        onScriptGenerated={(script) => setText(script)} 
      />
    </div>
  );
};

export default App;