import React from 'react';
import { useAppStore } from '../../../store/useAppStore';

export const FinalPromptDisplay = () => {
  const { finalPrompt, setFinalPrompt } = useAppStore();

  return (
    <div className="w-full bg-white border-t border-gray-200 p-4 shrink-0">
      <div className="max-w-4xl mx-auto flex gap-4">
        <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                Final Prompt Preview
            </label>
            <textarea
            value={finalPrompt}
            onChange={(e) => setFinalPrompt(e.target.value)}
            className="w-full h-20 p-3 text-sm text-gray-800 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-mono leading-relaxed bg-gray-50"
            />
        </div>
      </div>
    </div>
  );
};