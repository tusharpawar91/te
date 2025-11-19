import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ModeSelector } from './components/ModeSelector';
import { BackgroundSelector } from './components/BackgroundSelector';
import { Button } from './components/Button';
import { ImageDisplay } from './components/ImageDisplay';
import { generateNewImage } from './services/geminiService';
import { PhotoIcon, SparklesIcon } from './components/Icon';
import type { PortraitMode, BackgroundStyle } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<PortraitMode>('couple');
  const [backgroundStyle, setBackgroundStyle] = useState<BackgroundStyle>('normal');
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File | null) => {
    if (file) {
      setOriginalImage(file);
      setOriginalImageUrl(URL.createObjectURL(file));
      setGeneratedImageUrl(null);
      setError(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = (err) => reject(err);
    });

  const handleGenerateClick = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const base64Image = await fileToBase64(originalImage);
      const generatedBase64 = await generateNewImage(base64Image, originalImage.type, mode, backgroundStyle);
      setGeneratedImageUrl(`data:${originalImage.type};base64,${generatedBase64}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during image generation.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, mode, backgroundStyle]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Controls */}
            <div className="lg:col-span-4 xl:col-span-3 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 self-start">
              <h2 className="text-xl font-semibold text-sky-400 mb-6">Controls</h2>
              <div className="space-y-8">
                <div>
                  <label className="text-sm font-medium text-slate-300 block mb-2">1. Upload Photo</label>
                  <ImageUploader onImageChange={handleImageChange} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 block mb-2">2. Select Portrait Mode</label>
                  <ModeSelector currentMode={mode} onModeChange={setMode} />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 block mb-2">3. Select Background Style</label>
                  <BackgroundSelector currentStyle={backgroundStyle} onStyleChange={setBackgroundStyle} />
                </div>
                <div>
                  <Button
                    onClick={handleGenerateClick}
                    disabled={!originalImage || isLoading}
                    className="w-full"
                  >
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    {isLoading ? 'Recreating...' : 'Recreate Photo'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Image Display */}
            <div className="lg:col-span-8 xl:col-span-9">
              {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-6" role="alert">
                  <strong className="font-bold">Error: </strong>
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
              
              {!originalImageUrl && !isLoading && (
                  <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-2xl text-slate-500 p-8 text-center">
                      <PhotoIcon className="w-16 h-16 mb-4"/>
                      <h3 className="text-xl font-semibold text-slate-300">Your recreated photo will appear here</h3>
                      <p className="mt-2 max-w-sm">Upload a photo and click "Recreate Photo" to see the magic happen.</p>
                  </div>
              )}
              
              {(originalImageUrl || isLoading) && (
                 <ImageDisplay
                    originalImageUrl={originalImageUrl}
                    generatedImageUrl={generatedImageUrl}
                    isLoading={isLoading}
                 />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;