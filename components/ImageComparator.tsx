import React, { useState } from 'react';
import { DownloadIcon, ShareIcon } from './Icon';

interface ImageComparatorProps {
  originalImageUrl: string;
  generatedImageUrl: string;
}

// Helper function to convert data URI to Blob for sharing
const dataURItoBlob = (dataURI: string): Blob => {
    const parts = dataURI.split(',');
    const mime = parts[0].match(/:(.*?);/)?.[1];
    const b64 = parts[1];
  
    const binary = atob(b64);
    const array = [];
    for (let i = 0; i < binary.length; i++) {
      array.push(binary.charCodeAt(i));
    }
    return new Blob([new Uint8Array(array)], { type: mime });
};

export const ImageComparator: React.FC<ImageComparatorProps> = ({ originalImageUrl, generatedImageUrl }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImageUrl;
    const mimeType = generatedImageUrl.split(';')[0].split(':')[1];
    const extension = mimeType ? mimeType.split('/')[1] : 'png';
    link.download = `recreated-photo.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [] })) {
      try {
        const blob = dataURItoBlob(generatedImageUrl);
        const fileName = `recreated-photo.${blob.type.split('/')[1] || 'png'}`;
        const file = new File([blob], fileName, { type: blob.type });

        await navigator.share({
          files: [file],
          title: 'AI Photo Recreator',
          text: 'Check out this amazing photo I recreated using the AI Photo Recreator!',
          url: window.location.href,
        });
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          console.error('Error sharing image:', error);
          alert('Failed to share image. Please try again or download it manually.');
        }
      }
    } else {
      alert('Your browser does not support sharing files directly. Please download the image and share it manually!');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
        <h3 className="text-xl font-semibold text-slate-300 mb-4 text-center">Compare Photos</h3>
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-slate-700 group select-none">
            {/* Base Image (Original) */}
            <div className="absolute inset-0 flex items-center justify-center">
                <img src={originalImageUrl} alt="Original" className="w-full h-full object-contain" />
                <div className="absolute top-2 left-2 bg-black/50 text-white text-sm font-semibold px-3 py-1 rounded-full pointer-events-none">Original</div>
            </div>

            {/* Top Image (Generated) - Clipped */}
            <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img src={generatedImageUrl} alt="Recreated" className="w-full h-full object-contain" />
                 <div className="absolute top-2 right-2 bg-black/50 text-white text-sm font-semibold px-3 py-1 rounded-full pointer-events-none">Recreated</div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-sky-400 cursor-ew-resize pointer-events-none"
                style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-9 h-9 rounded-full bg-sky-400 border-4 border-slate-900 flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                       <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25" />
                    </svg>
                </div>
            </div>

            {/* Invisible Slider Input */}
            <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0"
                aria-label="Image comparison slider"
            />

            {/* Action Buttons */}
            <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                <button
                    onClick={handleShare}
                    className="bg-slate-900/50 hover:bg-sky-600 text-white p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                    aria-label="Share recreated photo"
                >
                    <ShareIcon className="w-6 h-6" />
                </button>
                <button
                    onClick={handleDownload}
                    className="bg-slate-900/50 hover:bg-sky-600 text-white p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                    aria-label="Download recreated photo"
                >
                    <DownloadIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
        <div className="mt-4 text-center text-slate-400">
            <p>Slide the handle to compare the images.</p>
        </div>
    </div>
  );
};