import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Lets the current slide register what the Space key plays (usually its "Listen to all").
 * The last registered handler wins; it is cleared when the component unmounts.
 */
type Handler = () => void;
interface Ctx {
  set: (h: Handler | null) => void;
  get: () => Handler | null;
}

const PrimaryAudioContext = createContext<Ctx | null>(null);

export function PrimaryAudioProvider({ children }: { children: ReactNode }) {
  // A stable mutable holder: registering a handler must not re-render the player.
  const [ctx] = useState<Ctx>(() => {
    let handler: Handler | null = null;
    return { set: (h) => (handler = h), get: () => handler };
  });
  return <PrimaryAudioContext.Provider value={ctx}>{children}</PrimaryAudioContext.Provider>;
}

export function usePrimaryAudioHandle(): Ctx | null {
  return useContext(PrimaryAudioContext);
}

export function usePrimaryAudio(handler: Handler | null) {
  const ctx = useContext(PrimaryAudioContext);
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => {
    if (!ctx || !latest.current) return;
    const h = () => latest.current?.();
    ctx.set(h);
    return () => {
      if (ctx.get() === h) ctx.set(null);
    };
  }, [ctx]);
}
