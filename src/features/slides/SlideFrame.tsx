import type { ReactNode } from 'react';
import type { Slide } from '../../content/schema/index.ts';
import { Callout } from '../../components/ui/Callout.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Speakable } from '../../components/speech/Speakable.tsx';

/** Common slide chrome: heading, optional German heading, intro, body, tips. */
export function SlideFrame({
  slide,
  actions,
  children,
}: {
  slide: Slide;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-5">
      {(slide.title || actions) && (
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            {slide.title && <h2 className="text-2xl font-semibold sm:text-3xl">{slide.title}</h2>}
            {slide.titleDe && (
              <p className="de-text mt-1">
                <Speakable item={slide.titleDe} />
              </p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      {slide.title && <div className="gold-rule" aria-hidden="true" />}
      {slide.intro && (
        <p className="text-lg text-muted">
          <RichText value={slide.intro} />
        </p>
      )}
      {children}
      {slide.nativeTip && slide.nativeTip.length > 0 && (
        <div className="grid gap-3">
          {slide.nativeTip.map((c, i) => (
            <Callout key={i} callout={c} />
          ))}
        </div>
      )}
    </article>
  );
}
