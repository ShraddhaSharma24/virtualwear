import React from 'react';
import { useAppStore } from '../../../store/useAppStore';
import { User } from 'lucide-react';

const POSES = [
  { id: 'Standing Neutral', label: 'Neutral' },
  { id: 'Walking Forward', label: 'Walking' },
  { id: 'Hands on Hips', label: 'Hips' },
  { id: 'Sitting Casual', label: 'Sitting' },
  { id: 'Leaning Back', label: 'Leaning' },
  { id: 'Side Profile', label: 'Side' },
];

export const PoseSection = () => {
  const { pose, setPose } = useAppStore();

  return (
    <div className="space-y-4 p-4 border-b border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">3. Pose</h3>
      <div className="grid grid-cols-3 gap-2">
        {POSES.map((p) => (
          <button
            key={p.id}
            onClick={() => setPose(p.id)}
            className={`
              flex flex-col items-center justify-center p-2 rounded-lg border transition-all
              ${pose === p.id 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600' 
                : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-600'}
            `}
          >
            <User className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-medium">{p.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};