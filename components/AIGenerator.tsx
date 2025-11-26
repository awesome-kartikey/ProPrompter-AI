import React, { useState } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { generateScript } from '../services/gemini';
import { ScriptGenerationParams } from '../types';

interface AIGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  onScriptGenerated: (script: string) => void;
}

const AIGenerator: React.FC<AIGeneratorProps> = ({ isOpen, onClose, onScriptGenerated }) => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState<ScriptGenerationParams['length']>('medium');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    const script = await generateScript({ topic, tone, length });
    onScriptGenerated(script);
    setIsGenerating(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 dark:border-slate-700">
        
        <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-slate-800 dark:to-slate-800">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
            <Sparkles size={20} />
            <h2 className="font-bold text-lg">AI Script Generator</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              What is your video about?
            </label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="E.g., A welcome speech for a tech conference..."
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-24"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full p-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option>Professional</option>
                <option>Casual</option>
                <option>Enthusiastic</option>
                <option>Serious</option>
                <option>Humorous</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Length
              </label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value as any)}
                className="w-full p-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="short">Short (~1 min)</option>
                <option value="medium">Medium (~3 min)</option>
                <option value="long">Long (~5+ min)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !topic.trim()}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg shadow-indigo-200 dark:shadow-none transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
          >
            {isGenerating ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Writing Magic...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>Generate Script</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIGenerator;