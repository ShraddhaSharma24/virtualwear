import React from 'react';
import { useAppStore, HistoryItem } from '../../../store/useAppStore';
import { Clock, Star, ArrowRight, Sparkles } from 'lucide-react';

const TEMPLATES = [
  {
    name: "E-Commerce Clean",
    data: {
      model: { ethnicity: "Caucasian", bodyType: "Slim", pose: "Standing Neutral" },
      scene: { background: "Studio White", lighting: "Softbox Studio" },
      pose: "Standing Neutral"
    }
  },
  {
    name: "Urban Streetwear",
    data: {
      model: { ethnicity: "Mixed", bodyType: "Athletic" },
      scene: { background: "Urban Street", lighting: "Natural Sunlight" },
      pose: "Walking Forward"
    }
  },
  {
    name: "Luxury Editorial",
    data: {
      model: { ethnicity: "Asian", hairstyle: "Bob Cut" },
      scene: { background: "Luxury Interior", lighting: "Dramatic Contrast" },
      pose: "Leaning Back"
    }
  }
];

export const QuickActionsSidebar = () => {
  const { history, applyTemplate, loadHistoryItem, startGeneration, isGenerating } = useAppStore();

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Templates Section */}
        <div className="p-4 bg-white border-b border-gray-200">
            <div className="flex items-center gap-2 mb-3 text-indigo-600">
                <Star className="w-4 h-4" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Templates</h3>
            </div>
            <div className="space-y-2">
            {TEMPLATES.map((t, idx) => (
                <button
                key={idx}
                onClick={() => applyTemplate(t.data)}
                className="w-full text-left px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 border border-gray-200 rounded-md transition-colors flex items-center justify-between group"
                >
                {t.name}
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
            ))}
            </div>
        </div>

        {/* History Section */}
        <div className="p-4">
            <div className="flex items-center gap-2 mb-3 text-gray-500 sticky top-0 bg-gray-50 py-2 z-10">
                <Clock className="w-4 h-4" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">History</h3>
            </div>
            
            <div className="space-y-3">
            {history.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <p className="text-xs">No generations yet.</p>
                </div>
            ) : (
                history.map((item: HistoryItem) => (
                <div 
                    key={item.id} 
                    onClick={() => loadHistoryItem(item)}
                    className="group cursor-pointer rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all"
                >
                    <div className="aspect-[3/4] w-full bg-gray-100 relative overflow-hidden">
                        <img src={item.thumbnail} alt="History" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-2">
                        <p className="text-[10px] text-gray-500 line-clamp-2 leading-tight">{item.prompt}</p>
                        <p className="text-[9px] text-gray-400 mt-1">{item.date.toLocaleTimeString()}</p>
                    </div>
                </div>
                ))
            )}
            </div>
        </div>
      </div>

      {/* Primary Action Area */}
      <div className="p-4 bg-white border-t border-gray-200 shrink-0">
        <button
            onClick={startGeneration}
            disabled={isGenerating}
            className={`
                w-full flex items-center justify-center gap-2 px-4 py-4 rounded-xl font-bold text-white shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95
                ${isGenerating ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'}
            `}
        >
            {isGenerating ? (
                <>Generating...</>
            ) : (
                <>
                <Sparkles className="w-5 h-5" />
                Generate Try-On
                </>
            )}
        </button>
      </div>
    </div>
  );
};