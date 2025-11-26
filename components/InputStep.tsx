import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon, FileText } from 'lucide-react';
import { ReferenceImage } from '../types';

interface InputStepProps {
  requirements: string;
  setRequirements: (val: string) => void;
  images: ReferenceImage[];
  setImages: (val: ReferenceImage[] | ((prev: ReferenceImage[]) => ReferenceImage[])) => void;
  onSubmit: () => void;
  isProcessing: boolean;
}

export const InputStep: React.FC<InputStepProps> = ({
  requirements,
  setRequirements,
  images,
  setImages,
  onSubmit,
  isProcessing
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newImages: ReferenceImage[] = [];
      Array.from(e.target.files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            const base64String = (event.target.result as string).split(',')[1];
            setImages(prev => [
              ...prev,
              {
                file,
                previewUrl: URL.createObjectURL(file),
                base64: base64String,
                mimeType: file.type
              }
            ]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <FileText className="text-amber-500" />
          1. Requerimientos del Brief
        </h2>
        <p className="text-zinc-400 mb-4 text-sm">
          Describe los objetivos, la marca, el tamaño del espacio (ej. 10x10m), actividades deseadas y cualquier restricción técnica. Pega aquí el contenido de tu archivo de texto.
        </p>
        <textarea
          className="w-full h-48 bg-black/50 border border-zinc-700 rounded-xl p-4 text-zinc-100 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all resize-none"
          placeholder="Ej: Necesitamos un stand de 6x6m para una marca de cerveza. Debe tener un área de descanso, un photo opportunity con luces neón y una barra de servicio. El estilo debe ser industrial pero acogedor..."
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
        />
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <ImageIcon className="text-amber-500" />
          2. Imágenes de Referencia (Moodboard)
        </h2>
        <p className="text-zinc-400 mb-4 text-sm">
          Sube imágenes de otros stands, texturas, iluminación o arquitectura que sirvan de inspiración.
        </p>
        
        <div 
          className="border-2 border-dashed border-zinc-700 rounded-xl p-8 text-center hover:border-amber-500/50 hover:bg-zinc-800/50 transition-all cursor-pointer group"
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            multiple 
            accept="image/*"
            onChange={handleFileChange}
          />
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 bg-zinc-800 rounded-full group-hover:bg-zinc-700 transition-colors">
              <Upload className="w-8 h-8 text-amber-500" />
            </div>
            <p className="text-zinc-300 font-medium">Haz clic para subir imágenes</p>
            <p className="text-zinc-500 text-sm">JPG, PNG (Máx 5MB)</p>
          </div>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {images.map((img, idx) => (
              <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden bg-black">
                <img src={img.previewUrl} alt="preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <button
                  onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                  className="absolute top-2 right-2 p-1.5 bg-red-500/80 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={onSubmit}
          disabled={!requirements || isProcessing}
          className={`
            px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 shadow-lg shadow-amber-500/20
            transition-all duration-300 transform hover:scale-105
            ${!requirements || isProcessing 
              ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-amber-500/40'}
          `}
        >
          {isProcessing ? 'Procesando Propuesta...' : 'Generar Propuesta con IA'}
        </button>
      </div>
    </div>
  );
};