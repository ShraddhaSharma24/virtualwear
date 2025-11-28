import React from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { Sparkles, Loader2, Maximize2, Edit3 } from 'lucide-react';
import { FinalPromptDisplay } from './FinalPromptDisplay';

export const PreviewCanvas = () => {
  const { isGenerating, generatedResult, output, setActiveTab, resetEditSettings } = useAppStore();

  const handleEditClick = () => {
    resetEditSettings();
    setActiveTab('edit');
  };

  // Calculate aspect ratio container style
  const getAspectRatioClass = () => {
      switch(output.aspectRatio) {
          case '16:9': return 'aspect-video';
          case '1:1': return 'aspect-square';
          default: return 'aspect-[3/4]';
      }
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Canvas Area */}
      <div className="flex-1 bg-gray-100 relative p-8 flex items-center justify-center overflow-auto">
         {/* Dot pattern background */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <div className={`relative w-full max-w-lg shadow-2xl bg-white rounded-lg overflow-hidden transition-all duration-300 ${getAspectRatioClass()}`}>
            {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 z-10">
                    <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-3" />
                    <p className="text-sm font-medium text-gray-600 animate-pulse">Synthesizing virtual try-on...</p>
                </div>
            ) : generatedResult ? (
                <div className="relative group w-full h-full">
                    <img src={generatedResult} alt="Generated Try-On" className="w-full h-full object-cover" />
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button 
                            onClick={handleEditClick}
                            className="flex items-center gap-2 px-5 py-2 bg-white text-gray-900 rounded-full font-medium shadow-lg hover:bg-gray-50 transform hover:scale-105 transition-all"
                        >
                            <Edit3 className="w-4 h-4" />
                            Edit in Studio
                        </button>
                    </div>

                    <button className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-5 h-5" />
                    </button>
                </div>
            ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 bg-gray-50 border-2 border-dashed border-gray-200 m-4 rounded-lg">
                    <Sparkles className="w-12 h-12 mb-2 opacity-50" />
                    <p className="text-sm font-medium">VirtuWear Output Preview</p>
                    <p className="text-xs opacity-70 mt-1">Configure settings to generate</p>
                </div>
            )}
        </div>
      </div>

      {/* Controls & Prompt */}
      <div className="bg-white z-10">
          <FinalPromptDisplay />
      </div>
    </div>
  );
};