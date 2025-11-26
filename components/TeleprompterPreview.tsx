import React, { useEffect, useRef, useState, useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { TeleprompterSettings } from '../types';

interface TeleprompterPreviewProps {
  text: string;
  settings: TeleprompterSettings;
  isFullscreen: boolean;
}

const TeleprompterPreview: React.FC<TeleprompterPreviewProps> = ({ text, settings, isFullscreen }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  
  // Refs for values used inside the animation loop to avoid stale closures
  const isPlayingRef = useRef(settings.isPlaying);
  const speedRef = useRef(settings.speed);

  // Sync refs with props
  useEffect(() => {
    isPlayingRef.current = settings.isPlaying;
    speedRef.current = settings.speed;
  }, [settings.isPlaying, settings.speed]);

  // Derived HTML from Markdown
  const htmlContent = useMemo(() => {
    const rawHtml = marked.parse(text || "Enter text to start...");
    return DOMPurify.sanitize(rawHtml as string);
  }, [text]);

  // Main Scrolling Logic
  const animate = (time: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = time;
    // Calculate delta time in seconds (though simple per-frame addition is often smoother for teleprompters)
    // We'll use a hybrid approach: Base speed multiplier + speed setting
    
    if (isPlayingRef.current && scrollContainerRef.current) {
        // 0.06 is a base multiplier to make the speed slider feel natural (0-10 range)
        // Adjust this value to calibrate "Speed 10"
        const pixelShift = speedRef.current * 0.8; 
        
        if (pixelShift > 0) {
            scrollContainerRef.current.scrollTop += pixelShift;
        }
    }

    rafRef.current = requestAnimationFrame(animate);
    lastTimeRef.current = time;
  };

  useEffect(() => {
    // Start loop
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []); // Run once on mount, logic inside handles state changes via refs

  // Auto-scroll when user manually changes position? 
  // Teleprompters usually just keep scrolling. 
  
  // Calculate estimated pixels per second for the "Advanced" requirement
  const pixelsPerSecond = Math.round(settings.speed * 0.8 * 60);

  return (
    <div className={`relative h-full overflow-hidden transition-colors duration-300 ${settings.isDarkMode ? 'bg-black' : 'bg-white'}`}>
      
      {/* Speed Indicator Overlay (Advanced Feature) */}
      <div className="absolute top-4 right-4 z-10 pointer-events-none opacity-50 bg-black/30 text-white px-2 py-1 rounded text-xs font-mono">
        {pixelsPerSecond} px/s
      </div>

      {/* Guide Marker */}
      <div className="absolute top-1/2 left-0 right-0 z-20 pointer-events-none flex items-center">
         <div className="h-px bg-red-500 w-8 opacity-50"></div>
         <div className="h-px border-t border-dashed border-red-500 flex-1 opacity-30"></div>
         <div className="h-px bg-red-500 w-8 opacity-50"></div>
         <span className="absolute right-0 -mt-6 mr-2 text-xs text-red-500 font-mono opacity-50">EYE LEVEL</span>
      </div>

      {/* Scroll Area */}
      <div 
        ref={scrollContainerRef}
        className={`
          h-full w-full overflow-y-auto overflow-x-hidden
          scroll-smooth no-scrollbar
          ${settings.isMirrored ? 'scale-x-[-1]' : ''}
        `}
        style={{
             // Hide scrollbar for cleaner look but allow manual scroll
             scrollbarWidth: 'none', 
             msOverflowStyle: 'none'
        }}
      >
        <div 
          className={`
            max-w-4xl mx-auto px-8 md:px-16 py-[50vh]
            prose prose-lg md:prose-xl lg:prose-2xl
            font-sans font-bold leading-normal
          `}
          style={{ 
            fontSize: `${settings.fontSize}px`,
            color: settings.isDarkMode ? '#ffffff' : '#000000',
            maxWidth: isFullscreen ? '1200px' : undefined
          }}
        >
          {/* We render the HTML. We add a specialized class to handle basic markdown styling overrides if needed */}
          <div 
            dangerouslySetInnerHTML={{ __html: htmlContent }} 
            className="teleprompter-content text-center whitespace-pre-wrap outline-none" 
          />
        </div>
      </div>

      {/* CSS overlay for scroll fade effect */}
      <div className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ${settings.isDarkMode ? 'from-black' : 'from-white'} to-transparent z-10 pointer-events-none`}></div>
      <div className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t ${settings.isDarkMode ? 'from-black' : 'from-white'} to-transparent z-10 pointer-events-none`}></div>

    </div>
  );
};

export default TeleprompterPreview;