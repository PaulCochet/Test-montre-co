
import React, { useState } from 'react';
import { analyzeFigmaDesign } from '../../services/geminiService';
import { useHaptics } from '../../hooks/useHaptics';

const Analyze: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { success, error, tap } = useHaptics();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      tap();
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    tap();
    const result = await analyzeFigmaDesign(image);
    setAnalysis(result || "Failed to analyze.");
    setLoading(false);
    if (result && !result.includes("Error")) {
      success();
    } else {
      error();
    }
  };

  return (
    <div className="h-full w-full bg-black p-4 flex flex-col watch-scroll overflow-y-auto">
      <h2 className="text-sm font-semibold mb-4 text-center text-zinc-400">Design Importer</h2>
      
      {!image ? (
        <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-3xl p-4 text-center">
          <i className="fas fa-file-upload text-zinc-600 text-3xl mb-2"></i>
          <p className="text-[10px] text-zinc-500 mb-4">Upload your Figma design screenshot</p>
          <label className="bg-zinc-100 text-black px-4 py-2 rounded-full text-xs font-bold cursor-pointer active:scale-95 transition-transform">
            Choose File
            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden aspect-square border border-zinc-800">
            <img src={image} alt="Design" className="w-full h-full object-cover" />
            <button 
                onClick={() => { setImage(null); setAnalysis(null); tap(); }}
                className="absolute top-2 right-2 bg-black/50 p-1 rounded-full text-white"
            >
                <i className="fas fa-times"></i>
            </button>
          </div>
          
          {!analysis && (
            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className={`w-full py-3 rounded-full text-xs font-bold transition-all ${loading ? 'bg-zinc-800 text-zinc-500' : 'bg-blue-600 text-white active:scale-95'}`}
            >
              {loading ? <i className="fas fa-spinner animate-spin mr-2"></i> : 'Analyze UI'}
            </button>
          )}

          {analysis && (
            <div className="bg-zinc-900 rounded-2xl p-4 text-[10px] text-zinc-300 whitespace-pre-wrap leading-relaxed">
                <div className="text-blue-400 font-bold mb-2 flex items-center">
                    <i className="fas fa-magic mr-2"></i> AI Suggestions:
                </div>
                {analysis}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Analyze;
