import { create } from 'zustand';

/** Ephemeral UI state (not persisted). */
interface UiState {
  lessonDrawerOpen: boolean;
  setLessonDrawer: (open: boolean) => void;
}

export const useUi = create<UiState>()((set) => ({
  lessonDrawerOpen: false,
  setLessonDrawer: (open) => set({ lessonDrawerOpen: open }),
}));
