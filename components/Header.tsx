import React from 'react';

export const Header: React.FC = () => (
  <header>
    <div className="w-full max-w-lg mx-auto mt-4 mb-6">
      <div className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500" />
    </div>
    <p className="max-w-2xl mx-auto text-lg text-center text-slate-400">
      Generate a brand new, professional-style portrait. Our AI recreates the people from your photo in a completely different scene, pose, and style.
    </p>
  </header>
);