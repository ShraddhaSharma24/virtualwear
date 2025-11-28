import React from 'react';
import { Wand2, Sliders } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { ThreeColumnLayout } from '../Layout/ThreeColumnLayout';
import { ModelBuilderWizard } from '../Generation/LeftSidebar/ModelBuilderWizard';
import { PreviewCanvas } from '../Generation/MainCanvas/PreviewCanvas';
import { QuickActionsSidebar } from '../Generation/RightSidebar/QuickActionsSidebar';
import { EditingWorkspace } from '../Editing/EditingWorkspace';

export const MainTabs = () => {
  const { activeTab, setActiveTab } = useAppStore();

  return (
    <div className="flex flex-col h-full">
      {/* Sub-header Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('generate')}
            className={`
              flex items-center gap-2 py-3 text-sm font-medium border-b-2 transition-colors
              ${activeTab === 'generate' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
            `}
          >
            <Wand2 className="w-4 h-4" />
            Generation
          </button>
          <button
            onClick={() => setActiveTab('edit')}
            className={`
              flex items-center gap-2 py-3 text-sm font-medium border-b-2 transition-colors
              ${activeTab === 'edit' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
            `}
          >
            <Sliders className="w-4 h-4" />
            Editing Studio
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'generate' ? (
           <ThreeColumnLayout
             leftSidebar={<ModelBuilderWizard />}
             main={<PreviewCanvas />}
             rightSidebar={<QuickActionsSidebar />}
           />
        ) : (
           <EditingWorkspace />
        )}
      </div>
    </div>
  );
};