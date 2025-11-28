import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
    Sun, Contrast, Droplet, Sliders, Wand2, Scissors, 
    RotateCw, ZoomIn, Palette, Layers, Eye
} from 'lucide-react';

const SliderControl = ({ icon: Icon, label, value, min = 0, max = 100, onChange }: any) => (
  <div className="mb-5">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2 text-xs font-medium text-gray-700">
        <Icon className="w-3.5 h-3.5 text-gray-500" />
        {label}
      </div>
      <span className="text-[10px] text-gray-500 font-mono">{value}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
    />
  </div>
);

const PRESET_FILTERS = [
    { name: 'Normal', settings: { brightness: 100, contrast: 100, saturation: 100, sepia: 0, grayscale: 0 } },
    { name: 'B&W', settings: { brightness: 100, contrast: 120, saturation: 0, sepia: 0, grayscale: 100 } },
    { name: 'Vintage', settings: { brightness: 110, contrast: 90, saturation: 80, sepia: 50, grayscale: 0 } },
    { name: 'Vivid', settings: { brightness: 110, contrast: 130, saturation: 150, sepia: 0, grayscale: 0 } },
    { name: 'Drama', settings: { brightness: 90, contrast: 150, saturation: 90, sepia: 10, grayscale: 0 } },
];

export const EditingToolbox = () => {
  const { editSettings, updateEditSettings } = useAppStore();
  const [activeTab, setActiveTab] = useState<'adjust' | 'filters' | 'transform'>('adjust');

  return (
    <div className="h-full flex flex-col bg-gray-50">
        {/* Tool Tabs */}
        <div className="flex border-b border-gray-200 bg-white">
            <button 
                onClick={() => setActiveTab('adjust')}
                className={`flex-1 py-3 text-xs font-medium border-b-2 ${activeTab === 'adjust' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500'}`}
            >
                Adjust
            </button>
            <button 
                onClick={() => setActiveTab('filters')}
                className={`flex-1 py-3 text-xs font-medium border-b-2 ${activeTab === 'filters' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500'}`}
            >
                Filters
            </button>
            <button 
                onClick={() => setActiveTab('transform')}
                className={`flex-1 py-3 text-xs font-medium border-b-2 ${activeTab === 'transform' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500'}`}
            >
                Transform
            </button>
        </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8">
        {/* AI Tools (Always Visible) */}
        <div>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Wand2 className="w-3 h-3" /> AI Enhancements
            </h3>
            <div className="grid grid-cols-2 gap-2">
                <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-200 bg-white hover:border-indigo-400 hover:shadow-sm text-gray-700 hover:text-indigo-600 transition-all group">
                    <Wand2 className="w-5 h-5 mb-1 text-indigo-500 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-medium">Auto Enhance</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-200 bg-white hover:border-indigo-400 hover:shadow-sm text-gray-700 hover:text-indigo-600 transition-all group">
                    <Scissors className="w-5 h-5 mb-1 text-pink-500 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-medium">Remove BG</span>
                </button>
            </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'adjust' && (
            <div>
                 <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Sliders className="w-3 h-3" /> Manual Adjustments
                </h3>
                
                <SliderControl 
                    icon={Sun} label="Brightness" value={editSettings.brightness} min={0} max={200}
                    onChange={(v: number) => updateEditSettings({ brightness: v })} 
                />
                <SliderControl 
                    icon={Contrast} label="Contrast" value={editSettings.contrast} min={0} max={200}
                    onChange={(v: number) => updateEditSettings({ contrast: v })} 
                />
                <SliderControl 
                    icon={Droplet} label="Saturation" value={editSettings.saturation} min={0} max={200}
                    onChange={(v: number) => updateEditSettings({ saturation: v })} 
                />
                 <SliderControl 
                    icon={Eye} label="Blur" value={editSettings.blur} min={0} max={20}
                    onChange={(v: number) => updateEditSettings({ blur: v })} 
                />
                 <SliderControl 
                    icon={Palette} label="Sepia" value={editSettings.sepia} min={0} max={100}
                    onChange={(v: number) => updateEditSettings({ sepia: v })} 
                />
            </div>
        )}

        {activeTab === 'filters' && (
             <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Layers className="w-3 h-3" /> Preset Filters
                </h3>
                <div className="grid grid-cols-2 gap-3">
                    {PRESET_FILTERS.map((f) => (
                        <button
                            key={f.name}
                            onClick={() => updateEditSettings(f.settings)}
                            className="p-3 text-sm text-left font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                        >
                            {f.name}
                        </button>
                    ))}
                </div>
             </div>
        )}

        {activeTab === 'transform' && (
             <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <RotateCw className="w-3 h-3" /> Transform
                </h3>
                <SliderControl 
                    icon={RotateCw} label="Rotate" value={editSettings.rotate} min={-180} max={180}
                    onChange={(v: number) => updateEditSettings({ rotate: v })} 
                />
                <SliderControl 
                    icon={ZoomIn} label="Zoom Scale" value={editSettings.scale} min={0.5} max={3}
                    onChange={(v: number) => updateEditSettings({ scale: v })} 
                />
             </div>
        )}

      </div>
    </div>
  );
};