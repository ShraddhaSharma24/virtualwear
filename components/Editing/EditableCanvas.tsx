import React from 'react';
import { useAppStore } from '../../store/useAppStore';

export const EditableCanvas = () => {
  const { generatedResult, editSettings } = useAppStore();

  if (!generatedResult) {
      return (
          <div className="flex-1 h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400 p-8 text-center">
              <p className="font-medium text-lg mb-2">Workspace Empty</p>
              <p className="text-sm opacity-70">Generate an image in the Generation tab to start editing.</p>
          </div>
      );
  }

  // Combine adjustments into CSS string
  const filterStyle = {
      filter: `
        brightness(${editSettings.brightness}%) 
        contrast(${editSettings.contrast}%) 
        saturate(${editSettings.saturation}%)
        blur(${editSettings.blur}px)
        grayscale(${editSettings.grayscale}%)
        sepia(${editSettings.sepia}%)
      `,
      transform: `
        rotate(${editSettings.rotate}deg)
        scale(${editSettings.scale})
      `
  };

  return (
    <div className="flex-1 h-full bg-[#1e1e1e] relative flex items-center justify-center p-12 overflow-hidden select-none">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.05]" 
        style={{ 
            backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }}
      ></div>

      <div className="relative shadow-2xl transition-all duration-200 ease-out origin-center">
         <img 
            src={generatedResult} 
            alt="Editing" 
            className="max-h-[calc(100vh-8rem)] max-w-[calc(100vw-30rem)] object-contain block" 
            style={filterStyle}
         />
      </div>
      
      {/* HUD Info */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md text-white/90 px-4 py-2 rounded-full text-[10px] font-mono border border-white/10 flex gap-4 shadow-lg z-10">
        <span>BRT:{editSettings.brightness}%</span>
        <span>CON:{editSettings.contrast}%</span>
        <span>SAT:{editSettings.saturation}%</span>
        <span>SCL:{editSettings.scale.toFixed(1)}x</span>
      </div>
    </div>
  );
};