import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';

interface ThemeSectionProps {
  readonly onOpenThemeModal: () => void;
}

export const ThemeSection: FC<ThemeSectionProps> = ({ onOpenThemeModal }) => {
  return (
    <section
      id="theme"
      className="relative isolate overflow-hidden pt-16 pb-28 sm:pt-20 sm:pb-36"
      style={{
        background:
          'radial-gradient(ellipse 75% 70% at 50% 52%, #5b0c1c 0%, #3d0611 54%, #26040b 100%)',
      }}
    >
      <img
        data-art
        src="/images/theme-gold-book.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -left-16 top-1/2 -z-10 h-[340px] w-[340px] -translate-y-1/2 object-contain opacity-25 mix-blend-screen sm:-left-28 sm:h-[430px] sm:w-[430px] sm:opacity-40 lg:h-[490px] lg:w-[490px] xl:-left-24 xl:opacity-65 2xl:left-0"
      />

      <img
        data-art
        src="/images/theme-campus-etching.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 object-contain opacity-20 mix-blend-screen sm:-right-32 sm:h-[450px] sm:w-[450px] sm:opacity-35 lg:h-[520px] lg:w-[520px] xl:-right-24 xl:opacity-55 2xl:right-0"
      />

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 25%, rgba(22, 3, 7, 0.55) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 -z-10"
        style={{
          background:
            'linear-gradient(180deg, #2b040c 0%, rgba(43,4,12,0.55) 40%, rgba(43,4,12,0) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(38,4,11,0) 0%, rgba(38,4,11,0.6) 55%, #26040b 100%)',
        }}
      />

      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div data-reveal className="eyebrow-line">Current Yearbook Theme</div>

        <h2 data-words className="mt-5 font-serif text-[1.9rem] font-semibold tracking-tight text-white sm:text-[2.5rem] xl:text-5xl">
          Lorem Ipsum Dolor
        </h2>

        <p data-reveal className="mt-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#d9ac68] sm:text-base sm:tracking-[0.22em]">
          Consectetur: Adipiscing Elit
        </p>

        <p data-reveal className="mt-6 font-serif text-[15px] font-medium text-balance text-[#f5ede5] sm:text-lg">
          Sed do eiusmod tempor incididunt ut labore et dolore.
        </p>

        <p data-reveal className="mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-[15px] text-[#dfcfc6]">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
          ea commodo consequat duis aute irure dolor in reprehenderit.
        </p>

        <div data-reveal className="mt-9">
          <button
            type="button"
            onClick={onOpenThemeModal}
            className="btn-crimson inline-flex cursor-pointer items-center gap-2 rounded-md px-7 py-3 text-xs font-semibold tracking-wide text-white sm:text-sm"
          >
            <span>Explore Theme</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
