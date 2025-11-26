import React from 'react';
import { ProposalData } from '../types';
import { Lightbulb, Layers, Zap, Users, Download, ArrowLeft } from 'lucide-react';

interface ResultDisplayProps {
  data: ProposalData;
  imageUrl?: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, imageUrl, onReset }) => {
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in-up pb-20">
      
      {/* Header Actions */}
      <div className="flex justify-between items-center mb-8 no-print">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          Crear Nueva Propuesta
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
        >
          <Download size={20} />
          Guardar PDF
        </button>
      </div>

      {/* Main Content Card */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Visual Header */}
        <div className="relative h-[400px] md:h-[600px] w-full bg-zinc-900 group">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Generated Stand Design" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-600">
              Generando visualización...
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <div className="inline-block px-3 py-1 bg-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              Corona Capital Proposal
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 leading-tight">
              {data.conceptTitle}
            </h1>
            <p className="text-xl text-zinc-300 max-w-2xl font-light">
              {data.conceptDescription}
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 bg-zinc-950">
          
          {/* Left Column: Technical & Flow */}
          <div className="space-y-10">
            <section>
              <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <Layers size={18} /> Materialidad
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.materials.map((mat, idx) => (
                  <span key={idx} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-300 text-sm">
                    {mat}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <Users size={18} /> Flujo de Usuario
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {data.userFlow}
              </p>
            </section>
          </div>

          {/* Right Column: Experience & Lighting */}
          <div className="space-y-10">
             <section>
              <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <Zap size={18} /> Activación & Experiencia
              </h3>
              <p className="text-zinc-300 leading-relaxed p-4 bg-zinc-900/50 rounded-xl border-l-2 border-amber-500">
                {data.activationIdea}
              </p>
            </section>

            <section>
              <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <Lightbulb size={18} /> Iluminación & Atmósfera
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {data.lighting}
              </p>
            </section>
          </div>

        </div>
        
        {/* Footer Branding */}
        <div className="bg-zinc-900 p-6 flex justify-between items-center border-t border-zinc-800">
          <span className="text-zinc-500 text-sm">Generado por AI Stand Architect</span>
          <span className="text-amber-500 font-bold">CC // 2025</span>
        </div>
      </div>
    </div>
  );
};
