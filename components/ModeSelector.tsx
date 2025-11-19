import React from 'react';
import type { PortraitMode } from '../types';

interface ModeSelectorProps {
  currentMode: PortraitMode;
  onModeChange: (mode: PortraitMode) => void;
}

const modes: { id: PortraitMode; label: string; description: string }[] = [
  { id: 'single', label: 'Single Portrait', description: 'A new photoshoot of one person.' },
  { id: 'couple', label: 'Couple (GF-BF) Portrait', description: 'Cinematic photo with a romantic vibe.' },
  { id: 'group', label: 'Group Portrait', description: 'Recreate all people in one frame.' },
];

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="space-y-3">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
            currentMode === mode.id
              ? 'bg-sky-500/10 border-sky-500 shadow-lg'
              : 'bg-slate-800 border-slate-700 hover:border-slate-500'
          }`}
        >
          <p className={`font-semibold ${
            currentMode === mode.id ? 'text-sky-400' : 'text-slate-200'
          }`}>{mode.label}</p>
          <p className="text-sm text-slate-400">{mode.description}</p>
        </button>
      ))}
    </div>
  );
};