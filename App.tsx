import React, { useState } from 'react';
import { AppState, ReferenceImage, GeneratedResult } from './types';
import { generateProposalText, generateProposalImage } from './services/geminiService';
import { InputStep } from './components/InputStep';
import { ResultDisplay } from './components/ResultDisplay';
import { Sparkles, Hexagon } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [requirements, setRequirements] = useState<string>('');
  const [images, setImages] = useState<ReferenceImage[]>([]);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');

  const handleGenerate = async () => {
    setAppState(AppState.PROCESSING);
    
    try {
      // Step 1: Text Generation
      setLoadingMessage("Analizando requerimientos y moodboard...");
      const textProposal = await generateProposalText(requirements, images);
      
      setResult({ textProposal });
      
      // Step 2: Image Generation
      setLoadingMessage("Diseñando visualización arquitectónica...");
      const visualUrl = await generateProposalImage(textProposal.imagePrompt);
      
      setResult({ textProposal, visualUrl });
      setAppState(AppState.RESULT);

    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.INPUT);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hexagon className="text-amber-500 fill-amber-500/20" />
            <span className="font-bold text-lg tracking-tight">StandGen <span className="text-zinc-500 font-normal">AI Architect</span></span>
          </div>
          <div className="text-xs text-zinc-500 font-mono hidden md:block">
            CORONA CAPITAL EDITION
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 pb-12">
        {appState === AppState.INPUT && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Diseña tu Experiencia de Marca
              </h1>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                Sube tus referencias y requerimientos. Nuestra IA generará un concepto creativo y una visualización arquitectónica para tu stand en minutos.
              </p>
            </div>
            <InputStep 
              requirements={requirements}
              setRequirements={setRequirements}
              images={images}
              setImages={setImages}
              onSubmit={handleGenerate}
              isProcessing={false}
            />
          </div>
        )}

        {appState === AppState.PROCESSING && (
          <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8 animate-pulse">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500 blur-xl opacity-20 rounded-full"></div>
              <Sparkles className="w-16 h-16 text-amber-500 relative z-10 animate-spin-slow" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-white">Generando Propuesta</h2>
              <p className="text-amber-400 font-mono">{loadingMessage}</p>
            </div>
            <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 animate-progress"></div>
            </div>
          </div>
        )}

        {appState === AppState.RESULT && result && (
          <ResultDisplay 
            data={result.textProposal}
            imageUrl={result.visualUrl}
            onReset={handleReset}
          />
        )}

        {appState === AppState.ERROR && (
          <div className="max-w-md mx-auto mt-20 text-center space-y-6">
            <div className="p-6 bg-red-900/20 border border-red-800 rounded-2xl">
              <h2 className="text-xl font-bold text-red-500 mb-2">Error de Generación</h2>
              <p className="text-zinc-400">Hubo un problema procesando tu solicitud con Gemini AI. Por favor verifica tu API Key o intenta nuevamente.</p>
            </div>
            <button 
              onClick={() => setAppState(AppState.INPUT)}
              className="text-white hover:text-amber-500 underline"
            >
              Volver a intentar
            </button>
          </div>
        )}
      </main>

      <style>{`
        @keyframes progress {
          0% { width: 0%; transform: translateX(-100%); }
          100% { width: 100%; transform: translateX(0); }
        }
        .animate-progress {
          animation: progress 2s infinite ease-in-out;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media print {
          .no-print { display: none; }
          body { background: white; color: black; }
        }
      `}</style>
    </div>
  );
};

export default App;
