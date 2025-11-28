import { create } from 'zustand';

// --- Interfaces ---

export interface GarmentState {
  description: string;
  images: File[];
}

export interface ModelSpecs {
  ethnicity: string;
  bodyType: string;
  age: string;
  height: string;
  hairstyle: string;
}

export interface SceneSpecs {
  background: string;
  cameraAngle: string;
  lighting: string;
}

export interface OutputSpecs {
  aspectRatio: string;
  type: 'image' | 'video';
}

export interface HistoryItem {
  id: string;
  thumbnail: string;
  prompt: string;
  date: Date;
}

export interface EditSettings {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  grayscale: number;
  sepia: number;
  rotate: number;
  scale: number;
}

export interface AppState {
  // Navigation
  activeTab: 'generate' | 'edit';

  // Slices
  garment: GarmentState;
  modelSpecs: ModelSpecs;
  pose: string;
  scene: SceneSpecs;
  output: OutputSpecs;
  
  // Generation State
  finalPrompt: string;
  isGenerating: boolean;
  generatedResult: string | null; // URL
  history: HistoryItem[];

  // Editing State
  editSettings: EditSettings;

  // Actions
  setActiveTab: (tab: 'generate' | 'edit') => void;

  setGarmentDescription: (desc: string) => void;
  addGarmentImage: (file: File) => void;
  removeGarmentImage: (index: number) => void;
  
  updateModelSpecs: (partial: Partial<ModelSpecs>) => void;
  setPose: (pose: string) => void;
  updateScene: (partial: Partial<SceneSpecs>) => void;
  updateOutput: (partial: Partial<OutputSpecs>) => void;
  
  setFinalPrompt: (prompt: string) => void;
  startGeneration: () => Promise<void>;
  
  updateEditSettings: (settings: Partial<EditSettings>) => void;
  resetEditSettings: () => void;
  
  applyTemplate: (template: { model: Partial<ModelSpecs>; scene: Partial<SceneSpecs>; pose: string }) => void;
  loadHistoryItem: (item: HistoryItem) => void;
}

// --- Helper: Dynamic Prompt Builder ---

const buildPrompt = (state: AppState): string => {
  const { garment, modelSpecs, pose, scene } = state;
  
  const parts = [
    "High quality, realistic virtual try-on photography.",
    `Model: ${modelSpecs.age} year old ${modelSpecs.ethnicity} ${modelSpecs.bodyType}, ${modelSpecs.height}, with ${modelSpecs.hairstyle} hair.`,
    `Wearing: ${garment.description || "a placeholder garment"}.`,
    `Pose: ${pose}.`,
    `Environment: ${scene.background}, lit by ${scene.lighting}, shot from ${scene.cameraAngle} angle.`
  ];

  return parts.join(' ');
};

// --- Store ---

export const useAppStore = create<AppState>((set, get) => ({
  activeTab: 'generate',

  garment: {
    description: "",
    images: []
  },
  modelSpecs: {
    ethnicity: "Caucasian",
    bodyType: "Slim",
    age: "25",
    height: "170cm",
    hairstyle: "Straight Long"
  },
  pose: "Standing Neutral",
  scene: {
    background: "Studio White",
    cameraAngle: "Eye Level",
    lighting: "Softbox Studio"
  },
  output: {
    aspectRatio: "3:4",
    type: "image"
  },
  
  finalPrompt: "High quality, realistic virtual try-on photography. Model: 25 year old Caucasian Slim, 170cm, with Straight Long hair. Wearing: a placeholder garment. Pose: Standing Neutral. Environment: Studio White, lit by Softbox Studio, shot from Eye Level angle.",
  isGenerating: false,
  generatedResult: null,
  history: [],
  
  editSettings: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    rotate: 0,
    scale: 1,
  },

  // --- Actions ---

  setActiveTab: (tab) => set({ activeTab: tab }),

  setGarmentDescription: (desc) => {
    set((state) => {
      const newState = { ...state, garment: { ...state.garment, description: desc } };
      return { ...newState, finalPrompt: buildPrompt(newState) };
    });
  },

  addGarmentImage: (file) => {
    set((state) => {
      if (state.garment.images.length >= 10) return state;
      return { ...state, garment: { ...state.garment, images: [...state.garment.images, file] } };
    });
  },

  removeGarmentImage: (index) => {
    set((state) => {
      const newImages = [...state.garment.images];
      newImages.splice(index, 1);
      return { ...state, garment: { ...state.garment, images: newImages } };
    });
  },

  updateModelSpecs: (partial) => {
    set((state) => {
      const newState = { ...state, modelSpecs: { ...state.modelSpecs, ...partial } };
      return { ...newState, finalPrompt: buildPrompt(newState) };
    });
  },

  setPose: (pose) => {
    set((state) => {
      const newState = { ...state, pose };
      return { ...newState, finalPrompt: buildPrompt(newState) };
    });
  },

  updateScene: (partial) => {
    set((state) => {
      const newState = { ...state, scene: { ...state.scene, ...partial } };
      return { ...newState, finalPrompt: buildPrompt(newState) };
    });
  },

  updateOutput: (partial) => {
    set((state) => ({ ...state, output: { ...state.output, ...partial } }));
  },

  setFinalPrompt: (prompt) => {
    set({ finalPrompt: prompt });
  },

  startGeneration: async () => {
    set({ isGenerating: true });
    
    // Simulate API Latency
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Generate Mock Result
    const newImage = `https://picsum.photos/800/1000?random=${Date.now()}`;
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      thumbnail: newImage,
      prompt: get().finalPrompt,
      date: new Date()
    };

    set((state) => ({
      isGenerating: false,
      generatedResult: newImage,
      history: [newItem, ...state.history]
    }));
  },
  
  updateEditSettings: (settings) => {
    set((state) => ({ editSettings: { ...state.editSettings, ...settings } }));
  },

  resetEditSettings: () => {
    set({
      editSettings: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        rotate: 0,
        scale: 1,
      }
    });
  },

  applyTemplate: (template) => {
    set((state) => {
      const newState = {
        ...state,
        modelSpecs: { ...state.modelSpecs, ...template.model },
        scene: { ...state.scene, ...template.scene },
        pose: template.pose
      };
      return { ...newState, finalPrompt: buildPrompt(newState) };
    });
  },
  
  loadHistoryItem: (item) => {
    set({ generatedResult: item.thumbnail, finalPrompt: item.prompt });
  }

}));