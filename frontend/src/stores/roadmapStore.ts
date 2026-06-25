import { create } from 'zustand';

interface RoadmapState {
  roadmap: any | null;
  setRoadmap: (roadmap: any) => void;
}

export const useRoadmapStore = create<RoadmapState>((set) => ({
  roadmap: null,
  setRoadmap: (roadmap) => set({ roadmap })
}));
