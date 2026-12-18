import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSettings } from '../../store/settings.ts';

const COLOURS = [
  'var(--color-logo-teal)',
  'var(--color-logo-yellow)',
  'var(--color-logo-flame)',
  'var(--color-logo-blue)',
  'var(--color-gold-500)',
];

/** SVG particle burst in brand colours. Not rendered when motion is reduced. */
export function Celebration() {
  const osReduced = useReducedMotion();
  const appReduced = useSettings((s) => s.reduceMotion);
  const particles = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => {
        const angle = (i / 42) * Math.PI * 2 + ((i * 37) % 10) / 10;
        const dist = 140 + ((i * 53) % 120);
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist * 0.7 - 40,
          r: 3 + (i % 4),
          shape: i % 3,
          colour: COLOURS[i % COLOURS.length]!,
          delay: (i % 7) * 0.03,
        };
      }),
    [],
  );
  if (osReduced || appReduced) return null;
  return (
    <svg
      className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 overflow-visible"
      width="1"
      height="1"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.g
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 160], opacity: [1, 1, 0], rotate: 220, scale: 1 }}
          transition={{ duration: 1.9, delay: p.delay, ease: 'easeOut' }}
        >
          {p.shape === 0 ? (
            <circle r={p.r} fill={p.colour} />
          ) : p.shape === 1 ? (
            <rect x={-p.r} y={-p.r / 2} width={p.r * 2} height={p.r} rx={1} fill={p.colour} />
          ) : (
            <path d={`M0 ${-p.r} L${p.r} 0 L0 ${p.r} L${-p.r} 0 Z`} fill={p.colour} />
          )}
        </motion.g>
      ))}
    </svg>
  );
}
