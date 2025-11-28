import React from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { Image as ImageIcon, Video } from 'lucide-react';

export const OutputSection = () => {
  const { output, updateOutput } = useAppStore();

  return (
    <div className="space-y-4 p-4">
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">5. Output</h3>
      
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">Aspect Ratio</label>
        <div className="flex gap-2">
            {['1:1', '3:4', '16:9'].map(ratio => (
                <button
                    key={ratio}
                    onClick={() => updateOutput({ aspectRatio: ratio })}
                    className={`
                        flex-1 py-1.5 text-xs font-medium rounded-md border
                        ${output.aspectRatio === ratio 
                            ? 'bg-indigo-600 text-white border-indigo-600' 
                            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}
                    `}
                >
                    {ratio}
                </button>
            ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">Format</label>
        <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
                onClick={() => updateOutput({ type: 'image' })}
                className={`
                    flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-all
                    ${output.type === 'image' ? 'bg-white shadow-sm text-indigo-700' : 'text-gray-500 hover:text-gray-700'}
                `}
            >
                <ImageIcon className="w-3.5 h-3.5" /> Image
            </button>
            <button
                 onClick={() => updateOutput({ type: 'video' })}
                className={`
                    flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-all
                    ${output.type === 'video' ? 'bg-white shadow-sm text-indigo-700' : 'text-gray-500 hover:text-gray-700'}
                `}
            >
                <Video className="w-3.5 h-3.5" /> Video
            </button>
        </div>
      </div>
    </div>
  );
};