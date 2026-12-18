import fullPng from '../../assets/brand/logo-full.png';
import fullWebp from '../../assets/brand/logo-full.webp';
import fullDarkPng from '../../assets/brand/logo-full-dark.png';
import fullDarkWebp from '../../assets/brand/logo-full-dark.webp';
import markWebp from '../../assets/brand/logo-mark.webp';
import markPng from '../../assets/brand/logo-mark.png';
import wordPng from '../../assets/brand/wordmark.png';
import wordWebp from '../../assets/brand/wordmark.webp';
import wordDarkPng from '../../assets/brand/wordmark-dark.png';
import wordDarkWebp from '../../assets/brand/wordmark-dark.webp';

function Pic({
  webp,
  png,
  className,
  alt = '',
}: {
  webp: string;
  png: string;
  className: string;
  alt?: string;
}) {
  return (
    <picture className="contents">
      <source srcSet={webp} type="image/webp" />
      <img src={png} alt={alt} className={className} decoding="async" />
    </picture>
  );
}

/** Header logo: full lockup on desktop, mark + wordmark on small screens, theme-aware. */
export function Logo() {
  return (
    <span className="flex min-w-0 items-center">
      {/* desktop: full lockup */}
      <Pic webp={fullWebp} png={fullPng} className="hidden h-11 w-auto sm:block dark:sm:hidden" />
      <Pic webp={fullDarkWebp} png={fullDarkPng} className="hidden h-11 w-auto dark:sm:block" />
      {/* mobile: mark + wordmark */}
      <span className="flex min-w-0 items-center gap-2 sm:hidden">
        <Pic webp={markWebp} png={markPng} className="h-8 w-8 shrink-0" />
        <Pic
          webp={wordWebp}
          png={wordPng}
          className="h-auto w-full max-w-[8.5rem] min-w-0 max-[359px]:hidden dark:hidden"
        />
        <Pic
          webp={wordDarkWebp}
          png={wordDarkPng}
          className="hidden h-auto w-full max-w-[8.5rem] min-w-0 max-[359px]:!hidden dark:block"
        />
      </span>
    </span>
  );
}

export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return <Pic webp={markWebp} png={markPng} className={className} />;
}
