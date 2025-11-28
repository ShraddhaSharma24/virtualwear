import React from 'react';
import { useAppStore } from '../../../store/useAppStore';

const SelectField = ({ label, value, onChange, options }: { label: string, value: string, onChange: (v: string) => void, options: string[] }) => (
  <div className="mb-3">
    <label className="block text-xs font-medium text-gray-700 mb-1">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white p-2 border"
    >
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export const SceneSection = () => {
  const { scene, updateScene } = useAppStore();

  return (
    <div className="space-y-4 p-4 border-b border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">4. Scene</h3>
      
      <SelectField
        label="Background"
        value={scene.background}
        onChange={(v) => updateScene({ background: v })}
        options={["Studio White", "Grey Gradient", "Urban Street", "Nature Park", "Luxury Interior", "Beach Sunset"]}
      />

      <SelectField
        label="Lighting"
        value={scene.lighting}
        onChange={(v) => updateScene({ lighting: v })}
        options={["Softbox Studio", "Natural Sunlight", "Dramatic Contrast", "Warm Hour", "Neon Cyberpunk"]}
      />

      <SelectField
        label="Camera Angle"
        value={scene.cameraAngle}
        onChange={(v) => updateScene({ cameraAngle: v })}
        options={["Eye Level", "Low Angle", "High Angle", "Dutch Tilt"]}
      />
    </div>
  );
};