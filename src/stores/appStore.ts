import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'zh_CN' | 'zh_TW';

export interface EnvironmentalFeature {
  greenery: boolean;
  buildings: boolean;
  mountains: boolean;
  cliffs: boolean;
  powerlines: boolean;
  sea: boolean;
  lakes: boolean;
  rivers: boolean;
}

export interface RoomPhoto {
  id: string;
  type: 'entrance' | 'bedroom' | 'bathroom' | 'kitchen' | 'living_room';
  photo: string;
  orientation: number; // degrees
}

export interface ExternalPhoto {
  id: string;
  room: string;
  photo: string;
}

export interface GridElement {
  id: string;
  type: 'entrance' | 'living_room' | 'bedroom' | 'bathroom' | 'kitchen' | 'storage' | 'window';
  x: number;
  y: number;
}

export interface FloorLayout {
  floor: number;
  elements: GridElement[];
  orientation: number; // North direction in degrees
}

export interface AnalysisData {
  id: string;
  createdAt: string;
  location: { lat: number; lng: number } | null;
  environmentalFeatures: EnvironmentalFeature;
  roomPhotos: RoomPhoto[];
  externalPhotos: ExternalPhoto[];
  floorLayouts: FloorLayout[];
  result?: AnalysisResult;
}

export interface AnalysisResult {
  summary: string;
  details: string[];
  suggestions: string[];
  score: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  coins: number;
  membership: 'free' | 'monthly' | 'quarterly';
}

interface AppState {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  
  // Auth
  isAuthenticated: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  
  // Analysis Wizard
  currentAnalysis: Partial<AnalysisData>;
  wizardStep: number;
  setWizardStep: (step: number) => void;
  updateAnalysis: (updates: Partial<AnalysisData>) => void;
  resetAnalysis: () => void;
  
  // History
  analysisHistory: AnalysisData[];
  addToHistory: (analysis: AnalysisData) => void;
  removeFromHistory: (id: string) => void;
}

const initialAnalysis: Partial<AnalysisData> = {
  environmentalFeatures: {
    greenery: false,
    buildings: false,
    mountains: false,
    cliffs: false,
    powerlines: false,
    sea: false,
    lakes: false,
    rivers: false,
  },
  roomPhotos: [],
  externalPhotos: [],
  floorLayouts: [],
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Language
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      
      // Auth
      isAuthenticated: false,
      user: null,
      login: (user) => set({ isAuthenticated: true, user }),
      logout: () => set({ isAuthenticated: false, user: null }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
      
      // Analysis Wizard
      currentAnalysis: initialAnalysis,
      wizardStep: 0,
      setWizardStep: (step) => set({ wizardStep: step }),
      updateAnalysis: (updates) => set((state) => ({
        currentAnalysis: { ...state.currentAnalysis, ...updates }
      })),
      resetAnalysis: () => set({ 
        currentAnalysis: initialAnalysis,
        wizardStep: 0 
      }),
      
      // History
      analysisHistory: [],
      addToHistory: (analysis) => set((state) => ({
        analysisHistory: [analysis, ...state.analysisHistory]
      })),
      removeFromHistory: (id) => set((state) => ({
        analysisHistory: state.analysisHistory.filter(a => a.id !== id)
      })),
    }),
    {
      name: 'fengshui-storage',
      partialize: (state) => ({
        language: state.language,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        analysisHistory: state.analysisHistory,
      }),
    }
  )
);
