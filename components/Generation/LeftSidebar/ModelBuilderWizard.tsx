import React from 'react';
import { GarmentInputSection } from './GarmentInputSection';
import { ModelGenSection } from './ModelGenSection';
import { PoseSection } from './PoseSection';
import { SceneSection } from './SceneSection';
import { OutputSection } from './OutputSection';

export const ModelBuilderWizard = () => {
  return (
    <div className="h-full overflow-y-auto">
      <GarmentInputSection />
      <ModelGenSection />
      <PoseSection />
      <SceneSection />
      <OutputSection />
      {/* Spacer for bottom scrolling */}
      <div className="h-10"></div>
    </div>
  );
};