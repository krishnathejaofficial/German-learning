import { useEffect, useRef, useState } from 'react';
import { BookMarked, ListOrdered, NotebookText, X } from 'lucide-react';
import type { Lesson } from '../../content/schema/index.ts';
import { RichText } from '../../components/ui/RichText.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';

type View = 'note' | 'reference';

/**
 * "Teacher's note and reference": the PPT's closing teacher slide plus a slide reference
 * (which PPT slide each app slide comes from), in a dialog opened from the Review slides.
 */
export function TeacherNoteButton({ lesson }: { lesson: Lesson }) {
  const [open, setOpen] = useState(false);
  if (!lesson.teacherNote) return null;
  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        <NotebookText className="h-4 w-4" aria-hidden="true" /> Teacher&apos;s note and reference
      </Button>
      {open && <TeacherNoteDialog lesson={lesson} onClose={() => setOpen(false)} />}
    </>
  );
}

function TeacherNoteDialog({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  const note = lesson.teacherNote!;
  const [view, setView] = useState<View>('note');
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => closeBtn.current?.focus(), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      data-no-swipe
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="teacher-note-title"
        className="flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-bg shadow-[var(--shadow)]"
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-5 py-3">
          <BookMarked className="h-6 w-6 text-primary" aria-hidden="true" />
          <h2 id="teacher-note-title" className="mr-auto text-xl font-bold">
            {note.title}
          </h2>
          <Segmented<View>
            label="Teacher's note view"
            value={view}
            onChange={setView}
            options={[
              { value: 'note', label: "Teacher's note", icon: NotebookText },
              { value: 'reference', label: 'Slide reference', icon: ListOrdered },
            ]}
          />
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close the teacher's note"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-fg hover:border-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          {view === 'note' ? (
            <div className="flex flex-col gap-4">
              <p className="text-lg">
                <RichText value={note.intro} highlight />
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {note.areas.map((a, i) => (
                  <section
                    key={a.label}
                    className={`rounded-2xl border-l-4 p-4 ${
                      i % 2 === 0 ? 'border-de bg-de-soft' : 'border-ending bg-ending-soft'
                    }`}
                  >
                    <h3
                      className={`mb-2 text-lg font-bold ${i % 2 === 0 ? 'text-de' : 'text-ending'}`}
                    >
                      {a.label}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {a.items.map((it) => (
                        <li
                          key={it}
                          className="rounded-full border border-line bg-surface px-3 py-1 font-bold"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <ul className="flex flex-col gap-2">
                {note.notes.map((n, i) => (
                  <li key={i} className="rounded-xl bg-surface-2 p-4">
                    <RichText value={n} highlight />
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">From PPT slide {note.sourceSlide}.</p>
            </div>
          ) : (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface">
                  <th scope="col" className="px-3 py-2 text-sm font-bold">
                    App slide
                  </th>
                  <th scope="col" className="px-3 py-2 text-sm font-bold">
                    Title
                  </th>
                  <th scope="col" className="px-3 py-2 text-sm font-bold">
                    PPT slide
                  </th>
                </tr>
              </thead>
              <tbody>
                {lesson.slides.map((s, i) => (
                  <tr key={s.id} className="border-t border-line">
                    <td className="px-3 py-2 font-bold text-de">{i + 1}</td>
                    <td className="px-3 py-2">{s.title ?? lesson.title.text}</td>
                    <td className="px-3 py-2 text-muted">
                      {s.sourceSlides?.length ? s.sourceSlides.join(', ') : 'App only'}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <td className="px-3 py-2 text-muted">-</td>
                  <td className="px-3 py-2">{note.title}</td>
                  <td className="px-3 py-2 text-muted">{note.sourceSlide}</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
