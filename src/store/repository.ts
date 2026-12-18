/**
 * Persistence boundary. Components never touch storage directly: the stores persist through a
 * ProgressRepository, so a backend (Supabase, Firebase ...) can be plugged in later by writing
 * another implementation of this interface.
 */
import type { StateStorage } from 'zustand/middleware';

export type ProgressRepository = StateStorage;

/** localStorage implementation; falls back to memory when storage is unavailable. */
export function createLocalRepository(): ProgressRepository {
  const memory = new Map<string, string>();
  const ls = (() => {
    try {
      const probe = '__aa_probe__';
      window.localStorage.setItem(probe, probe);
      window.localStorage.removeItem(probe);
      return window.localStorage;
    } catch {
      return null;
    }
  })();
  return {
    getItem: (name) => (ls ? ls.getItem(name) : (memory.get(name) ?? null)),
    setItem: (name, value) => (ls ? ls.setItem(name, value) : void memory.set(name, value)),
    removeItem: (name) => (ls ? ls.removeItem(name) : void memory.delete(name)),
  };
}

export const repository: ProgressRepository = createLocalRepository();
