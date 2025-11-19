import React from 'react';
import { Spinner } from './Spinner';
import { ImageComparator } from './ImageComparator';

interface ImageDisplayProps {
  originalImageUrl: string | null;
  generatedImageUrl: string | null;
  isLoading: boolean;
}

const ImageBox: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode; }> = ({ title, imageUrl, children }) => (
    <div className="flex flex-col w-full">
        <h3 className="text-lg font-semibold text-slate-300 mb-3 text-center">{title}</h3>
        <div className="relative aspect-square w-full bg-slate-800/50 rounded-2xl border border-slate-700 flex items-center justify-center overflow-hidden group">
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
            ) : (
                children
            )}
        </div>
    </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImageUrl, generatedImageUrl, isLoading }) => {
  if (generatedImageUrl && originalImageUrl) {
    return (
      <ImageComparator 
        originalImageUrl={originalImageUrl}
        generatedImageUrl={generatedImageUrl}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ImageBox title="Original Image" imageUrl={originalImageUrl} />
      <ImageBox 
        title="Recreated Photo" 
        imageUrl={null}
      >
        {isLoading && <Spinner />}
      </ImageBox>
    </div>
  );
};
