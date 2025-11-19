import React from 'react';
import type { BackgroundStyle } from '../types';

interface BackgroundSelectorProps {
  currentStyle: BackgroundStyle;
  onStyleChange: (style: BackgroundStyle) => void;
}

const styles: { id: BackgroundStyle; label: string; description: string }[] = [
  { id: 'normal', label: 'Normal (DSLR)', description: 'Bright, outdoor, realistic daylight.' },
  { id: 'foggy', label: 'Foggy / Cool', description: 'Misty outdoor vibe with cool tones.' },
  { id: 'cars', label: 'Cars & Bikes', description: 'Subtle vehicles in the background.' },
  { id: 'romantic', label: 'Romantic', description: 'Warm, soft focus, golden hour feel.' },
  { id: 'ladakh', label: 'Ladakh Mountains', description: 'Snowy or sandy mountain valley.' },
];

export const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({ currentStyle, onStyleChange }) => {
  return (
    <div className="space-y-3">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onStyleChange(style.id)}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
            currentStyle === style.id
              ? 'bg-sky-500/10 border-sky-500 shadow-lg'
              : 'bg-slate-800 border-slate-700 hover:border-slate-500'
          }`}
        >
          <p className={`font-semibold ${
            currentStyle === style.id ? 'text-sky-400' : 'text-slate-200'
          }`}>{style.label}</p>
          <p className="text-sm text-slate-400">{style.description}</p>
        </button>
      ))}
    </div>
  );
};