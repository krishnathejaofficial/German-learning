import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Eraser, Pen, Trash2, Undo2, X } from 'lucide-react';

/**
 * A full-screen whiteboard for the teacher: draw with mouse, pen or finger over a white board,
 * pick a colour and a size, erase, undo, clear. Drawings stay while the page is open (kept in
 * memory only, never saved). The board is always white, so its ink colours are fixed values
 * rather than theme tokens.
 */
type Point = { x: number; y: number };
type Stroke = { colour: string; size: number; erase: boolean; points: Point[] };

const INKS = [
  { name: 'Black', value: '#111827' },
  { name: 'Blue', value: '#0b4aa2' },
  { name: 'Red', value: '#c22e00' },
  { name: 'Green', value: '#1e7a3c' },
  { name: 'Purple', value: '#6b2fa3' },
];
const SIZES = [
  { name: 'Thin', value: 3 },
  { name: 'Medium', value: 6 },
  { name: 'Thick', value: 12 },
];

// Kept for the whole visit, so closing and reopening the board keeps the notes.
let saved: Stroke[] = [];

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke) {
  ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
  ctx.strokeStyle = s.colour;
  ctx.fillStyle = s.colour;
  ctx.lineWidth = s.erase ? s.size * 4 : s.size;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const [first, ...rest] = s.points;
  if (!first) return;
  if (!rest.length) {
    ctx.beginPath();
    ctx.arc(first.x, first.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  ctx.beginPath();
  ctx.moveTo(first.x, first.y);
  for (const p of rest) ctx.lineTo(p.x, p.y);
  ctx.stroke();
}

export function Whiteboard({ onClose }: { onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const strokes = useRef<Stroke[]>(saved);
  const current = useRef<Stroke | null>(null);
  const [ink, setInk] = useState(INKS[1]!.value);
  const [size, setSize] = useState(SIZES[1]!.value);
  const [erase, setErase] = useState(false);
  const [count, setCount] = useState(saved.length);

  const redraw = useCallback(() => {
    const c = canvas.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    for (const s of strokes.current) drawStroke(ctx, s);
  }, []);

  // Size the canvas to its box (sharp on high-density screens) and redraw on resize.
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = c.getBoundingClientRect();
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      redraw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  }, [redraw]);

  const commit = useCallback(() => {
    saved = strokes.current;
    setCount(strokes.current.length);
  }, []);
  const undo = useCallback(() => {
    strokes.current = strokes.current.slice(0, -1);
    commit();
    redraw();
  }, [commit, redraw]);
  const clear = () => {
    strokes.current = [];
    commit();
    redraw();
  };

  useEffect(() => closeBtn.current?.focus(), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, undo]);

  const pos = (e: PointerEvent<HTMLCanvasElement>): Point => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Whiteboard"
      className="fixed inset-0 z-[60] flex flex-col bg-bg"
      data-no-swipe
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-3 py-2 sm:px-5">
        <p className="mr-2 text-lg font-bold">Whiteboard</p>

        <div role="radiogroup" aria-label="Ink colour" className="flex items-center gap-1.5">
          {INKS.map((c) => {
            const on = !erase && ink === c.value;
            return (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={c.name}
                onClick={() => {
                  setInk(c.value);
                  setErase(false);
                }}
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 ${
                  on ? 'border-fg' : 'border-transparent'
                }`}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full ring-1 ring-black/10"
                  style={{ background: c.value }}
                >
                  {on && <Pen className="h-3.5 w-3.5 text-white" aria-hidden="true" />}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="radiogroup"
          aria-label="Line size"
          className="flex items-center rounded-xl border border-line"
        >
          {SIZES.map((sz) => (
            <button
              key={sz.value}
              type="button"
              role="radio"
              aria-checked={size === sz.value}
              aria-label={sz.name}
              onClick={() => setSize(sz.value)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                size === sz.value ? 'bg-primary text-on-primary' : 'text-fg'
              }`}
            >
              <span
                className="rounded-full bg-current"
                style={{ width: sz.value + 4, height: sz.value + 4 }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={erase}
          onClick={() => setErase((v) => !v)}
          className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 font-bold ${
            erase ? 'border-primary bg-primary text-on-primary' : 'border-line text-fg'
          }`}
        >
          <Eraser className="h-5 w-5" aria-hidden="true" /> Eraser
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={count === 0}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 font-bold text-fg disabled:opacity-50"
        >
          <Undo2 className="h-5 w-5" aria-hidden="true" /> Undo
        </button>
        <button
          type="button"
          onClick={clear}
          disabled={count === 0}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 font-bold text-fg disabled:opacity-50"
        >
          <Trash2 className="h-5 w-5" aria-hidden="true" /> Clear
        </button>

        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-bold text-on-primary"
        >
          <X className="h-5 w-5" aria-hidden="true" /> Close
        </button>
      </div>

      <canvas
        ref={canvas}
        aria-label="Drawing area. Draw with the mouse, a pen or a finger."
        className={`min-h-0 w-full flex-1 touch-none bg-white ${erase ? 'cursor-cell' : 'cursor-crosshair'}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          current.current = { colour: ink, size, erase, points: [pos(e)] };
          strokes.current = [...strokes.current, current.current];
          redraw();
        }}
        onPointerMove={(e) => {
          const s = current.current;
          if (!s) return;
          const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
          const r = e.currentTarget.getBoundingClientRect();
          for (const ev of events) s.points.push({ x: ev.clientX - r.left, y: ev.clientY - r.top });
          redraw();
        }}
        onPointerUp={() => {
          if (current.current) commit();
          current.current = null;
        }}
        onPointerCancel={() => {
          current.current = null;
          commit();
        }}
      />
    </div>
  );
}
