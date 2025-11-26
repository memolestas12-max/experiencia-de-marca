export interface ReferenceImage {
  file: File;
  previewUrl: string;
  base64: string;
  mimeType: string;
}

export interface ProposalData {
  conceptTitle: string;
  conceptDescription: string;
  materials: string[];
  lighting: string;
  userFlow: string;
  activationIdea: string;
  imagePrompt: string; // Used to generate the visualization
}

export interface GeneratedResult {
  textProposal: ProposalData;
  visualUrl?: string;
}

export enum AppState {
  INPUT = 'INPUT',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}
