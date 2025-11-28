import React from 'react';
import { ThreeColumnLayout } from '../Layout/ThreeColumnLayout';
import { EditingToolbox } from './EditingToolbox';
import { EditableCanvas } from './EditableCanvas';
import { Download, Save, Share2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const EditingWorkspace = () => {
    const { generatedResult } = useAppStore();

  return (
    <ThreeColumnLayout
      leftSidebar={<EditingToolbox />}
      main={<EditableCanvas />}
      rightSidebar={
        <div className="h-full flex flex-col bg-gray-50">
            <div className="p-4 border-b border-gray-200 bg-white">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Export</h3>
            </div>
            
            <div className="p-4 flex-1">
                <div className="space-y-3">
                    <button 
                        disabled={!generatedResult}
                        className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        <span className="text-sm font-medium">Download PNG</span>
                        <Download className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
                    </button>
                    
                    <button 
                         disabled={!generatedResult}
                        className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        <span className="text-sm font-medium">Save to Project</span>
                        <Save className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
                    </button>
                    
                    <button 
                         disabled={!generatedResult}
                        className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        <span className="text-sm font-medium">Share Link</span>
                        <Share2 className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
                    </button>
                </div>

                <div className="mt-8">
                     <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase">File Info</h4>
                     <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs text-gray-600 space-y-1">
                        <div className="flex justify-between">
                            <span>Format</span>
                            <span className="font-mono">PNG</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Dimensions</span>
                            <span className="font-mono">1024x1366</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Size</span>
                            <span className="font-mono">2.4 MB</span>
                        </div>
                     </div>
                </div>
            </div>
            
            <div className="p-4 border-t border-gray-200 bg-white">
                 <button 
                    disabled={!generatedResult}
                    className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg disabled:bg-gray-300 disabled:shadow-none"
                >
                     Export Image
                 </button>
            </div>
        </div>
      }
    />
  );
};