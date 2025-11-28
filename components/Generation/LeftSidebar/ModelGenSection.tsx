import React from 'react';
import { useAppStore, ModelSpecs } from '../../../store/useAppStore';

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

export const ModelGenSection = () => {
  const { modelSpecs, updateModelSpecs } = useAppStore();

  return (
    <div className="space-y-4 p-4 border-b border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">2. Model</h3>
      
      <SelectField
        label="Ethnicity"
        value={modelSpecs.ethnicity}
        onChange={(v) => updateModelSpecs({ ethnicity: v })}
        options={["Caucasian", "African American", "Asian", "Hispanic", "Middle Eastern", "Mixed"]}
      />

      <div className="grid grid-cols-2 gap-3">
        <SelectField
            label="Body Type"
            value={modelSpecs.bodyType}
            onChange={(v) => updateModelSpecs({ bodyType: v })}
            options={["Slim", "Athletic", "Curvy", "Plus Size", "Muscular"]}
        />
        <SelectField
            label="Height"
            value={modelSpecs.height}
            onChange={(v) => updateModelSpecs({ height: v })}
            options={["150cm", "160cm", "170cm", "180cm", "190cm"]}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SelectField
            label="Age Range"
            value={modelSpecs.age}
            onChange={(v) => updateModelSpecs({ age: v })}
            options={["18-24", "25-34", "35-44", "45-54", "55+"]}
        />
         <SelectField
            label="Hairstyle"
            value={modelSpecs.hairstyle}
            onChange={(v) => updateModelSpecs({ hairstyle: v })}
            options={["Straight Long", "Bob Cut", "Curly", "Ponytail", "Short Pixie", "Bald"]}
        />
      </div>
    </div>
  );
};