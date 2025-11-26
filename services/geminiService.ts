import { GoogleGenAI, Type } from "@google/genai";
import { ReferenceImage, ProposalData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for structured output
const PROPOSAL_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    conceptTitle: { type: Type.STRING, description: "Un nombre creativo y pegajoso para el stand." },
    conceptDescription: { type: Type.STRING, description: "Descripción detallada del concepto creativo, narrativa y vibra general." },
    materials: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING }, 
      description: "Lista de materiales clave a utilizar (ej: madera reciclada, neón, metal industrial)." 
    },
    lighting: { type: Type.STRING, description: "Descripción de la atmósfera de iluminación (ej: cálida, estroboscópica, reactiva)." },
    userFlow: { type: Type.STRING, description: "Cómo se mueven los asistentes dentro del espacio." },
    activationIdea: { type: Type.STRING, description: "Una idea interactiva o 'momento instagrammable' para los asistentes." },
    imagePrompt: { type: Type.STRING, description: "Un prompt detallado en inglés optimizado para generar una imagen fotorrealista de este stand, incluyendo iluminación, ángulo y estilo." }
  },
  required: ["conceptTitle", "conceptDescription", "materials", "lighting", "userFlow", "activationIdea", "imagePrompt"],
};

export const generateProposalText = async (
  requirements: string,
  images: ReferenceImage[]
): Promise<ProposalData> => {
  
  const imageParts = images.map(img => ({
    inlineData: {
      mimeType: img.mimeType,
      data: img.base64
    }
  }));

  const textPrompt = `
    Actúa como un Director Creativo Senior y Arquitecto especializado en diseño de experiencias para festivales de música masivos (estilo Corona Capital, Coachella, Lollapalooza).
    
    Tengo los siguientes requerimientos para un stand de marca:
    "${requirements}"
    
    Analiza las imágenes de referencia adjuntas para entender el estilo visual deseado.
    
    Genera una propuesta integral que sea innovadora, visualmente impactante y viable. El tono debe ser profesional pero emocionante.
    Responde estrictamente en formato JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [
          ...imageParts,
          { text: textPrompt }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: PROPOSAL_SCHEMA,
        temperature: 0.7,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No se generó texto.");
    
    return JSON.parse(jsonText) as ProposalData;

  } catch (error) {
    console.error("Error generating text proposal:", error);
    throw error;
  }
};

export const generateProposalImage = async (prompt: string): Promise<string> => {
  try {
    // Adding specific qualifiers for architectural rendering
    const enhancedPrompt = `${prompt}, architectural rendering, music festival atmosphere, night time, cinematic lighting, photorealistic, 8k, crowd in background, wide shot`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: enhancedPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K" 
        }
      }
    });

    // Extract image from response
    // For gemini-3-pro-image-preview, images come in inlineData within parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) throw new Error("No image generated");

    const imagePart = parts.find(p => p.inlineData);
    
    if (imagePart && imagePart.inlineData && imagePart.inlineData.data) {
      return `data:image/png;base64,${imagePart.inlineData.data}`;
    }

    throw new Error("Could not extract image data from response");

  } catch (error) {
    console.error("Error generating visual:", error);
    // Return a placeholder if generation fails to avoid crashing the whole flow
    return "https://picsum.photos/1920/1080?grayscale&blur=2"; 
  }
};