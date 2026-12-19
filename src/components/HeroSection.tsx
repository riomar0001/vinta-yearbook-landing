import type { FC } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface HeroSectionProps {
  readonly onOpenOrderModal: () => void;
  readonly onOpenArchiveModal: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({
  onOpenOrderModal,
  onOpenArchiveModal,
}) => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#090607] pt-24 pb-28 lg:pb-32"
    >
      <div data-hero-drift className="absolute inset-0 -z-20">
        <img
          data-hero-photo
          src="/images/hero-yearbook.jpg"
          alt="Vinta Yearbook maroon leather hardcover embossed in gold illuminated by a brass desk lamp on a walnut study desk"
          className="h-full w-full object-cover object-center lg:object-[62%_center]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,6,7,0.78) 0%, rgba(12,7,8,0.58) 32%, rgba(12,7,8,0.18) 54%, rgba(10,6,7,0) 74%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,6,7,0.68) 0%, rgba(9,6,7,0.1) 18%, rgba(9,6,7,0) 60%, rgba(9,6,7,0.5) 78%, #090607 91%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 75% 80% at 60% 50%, rgba(9,6,7,0) 35%, rgba(9,6,7,0.45) 70%, rgba(9,6,7,0.85) 100%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="max-w-lg lg:col-span-6">
          <div data-hero-item className="inline-flex items-center gap-2 rounded-full border border-[#a61e34]/55 bg-[#360711]/75 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#d9ac68]" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#f0cfa0]">
              Lorem Ipsum Dolor • Sit 1951
            </span>
          </div>

          <h1 data-hero-title className="mt-6 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[3.5rem]">
            Lorem Ipsum. Dolor
            <span className="block">Amet.</span>
            <span className="mt-1 block font-serif italic text-[#c42840] drop-shadow-[0_2px_18px_rgba(166,30,52,0.5)]">
              Consectetur Adipiscing.
            </span>
          </h1>

          <p data-hero-item className="mt-6 max-w-md text-sm leading-relaxed text-[#dfd5cd] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[15px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua enim ad minim.
          </p>

          <div data-hero-item className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenOrderModal}
              className="btn-crimson inline-flex cursor-pointer items-center gap-2.5 rounded-lg px-6 py-3.5 text-xs font-semibold tracking-wide text-white sm:text-sm"
            >
              <span>Lorem Ipsum Dolor</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenArchiveModal}
              className="btn-outline-gold inline-flex cursor-pointer items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-medium tracking-wide text-[#f2e8df] sm:text-sm"
            >
              <span>Sed Do Eiusmod Tempor</span>
            </button>
          </div>
        </div>

        <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
      </div>

      <WaveDivider variant="hero-to-about" />
    </section>
  );
};
