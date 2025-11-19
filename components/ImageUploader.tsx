
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon } from './Icon';

interface ImageUploaderProps {
  onImageChange: (file: File | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onImageChange(file);
    } else {
      setFileName(null);
      onImageChange(null);
    }
  };
  
  const handleDragOver = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
       setFileName(file.name);
       onImageChange(file);
    }
  }, [onImageChange]);

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div>
      <label
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="flex flex-col items-center justify-center w-full h-32 px-4 transition bg-slate-800 border-2 border-slate-700 border-dashed rounded-lg cursor-pointer hover:border-sky-500 hover:bg-slate-700/50"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
          <UploadIcon className="w-8 h-8 mb-3 text-slate-500" />
          <p className="mb-2 text-sm text-slate-400">
            <span className="font-semibold text-sky-400">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-slate-500">PNG, JPG, WEBP (MAX. 10MB)</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
        />
      </label>
      {fileName && (
        <div className="mt-3 text-sm text-center text-slate-400 truncate">
          Selected: <span className="font-medium text-slate-200">{fileName}</span>
        </div>
      )}
    </div>
  );
};
