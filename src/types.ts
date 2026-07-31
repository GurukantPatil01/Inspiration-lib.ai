export interface DesignItem {
  id: string;
  title: string;
  subtitle?: string; // Vibe tag, e.g. "warm editorial x print DNA"
  imageUrl: string;
  category: string;
  indexNumber: number; // e.g. 1, 2, 3...
  
  // Required fields from user request:
  vocabulary: string[]; // Design Vocabulary terms e.g. ["voxel-rendered landscape", "halftone CMYK dot texture"]
  aestheticDescription: string; // Aesthetic Description text field notes
  
  // Actionable assets:
  imagePrompt: string; // Pre-defined image prompt template
  brief: string; // Pre-defined creative brief template
  
  createdAt: string;
  isFavorite?: boolean;
}

export type CategoryType = 
  | 'ALL'
  | 'PRINT-TECH PAPER'
  | 'DITHER MONO'
  | 'VAST QUIET CINEMATIC'
  | 'DATA-AS-TEXTURE'
  | 'CLASSICAL REMIX'
  | 'GLITCHED ANTIQUITY'
  | 'ILLUSTRATED STORYBOOK'
  | 'REFERENCE STYLES';

export interface CategoryInfo {
  name: CategoryType;
  label: string;
  count: number;
}
