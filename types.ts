
export interface ArtStyle {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
  imageUrl: string;
}

export interface CharacterConcept {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
  icon: string;
}

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
}

export type Step = 'style' | 'concept' | 'details' | 'result';
