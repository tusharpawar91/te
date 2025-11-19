
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={`
        inline-flex items-center justify-center px-6 py-3 border border-transparent 
        text-base font-medium rounded-md shadow-sm text-white 
        bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 
        focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500
        transition-colors duration-200
        disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
};
