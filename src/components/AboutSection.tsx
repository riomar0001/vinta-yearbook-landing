import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { FallingBokeh } from './FallingBokeh';

interface AboutSectionProps {
  readonly onOpenAboutModal: () => void;
}

interface PolaroidPhoto {
  readonly src: string;
  readonly alt: string;
  readonly className: string;
  readonly rotation: string;
}

const POLAROID_PHOTOS: readonly PolaroidPhoto[] = [
  {
    src: '/images/about-courtyard.jpg',
    alt: 'Lorem ipsum dolor sit amet courtyard',
    className: 'top-2 left-[14%] w-[44%] z-10',
    rotation: '-5deg',
  },
  {
    src: '/images/about-signing.jpg',
    alt: 'Consectetur adipiscing elit signing',
    className: '-top-2 right-[4%] w-[41%] z-20',
    rotation: '8deg',
  },
  {
    src: '/images/about-campus.jpg',
    alt: 'Sed do eiusmod tempor campus',
    className: 'top-[20%] left-[2%] w-[52%] z-20',
    rotation: '-7deg',
  },
  {
    src: '/images/about-ceremony.jpg',
    alt: 'Incididunt ut labore ceremony',
    className: 'top-[32%] right-0 w-[40%] z-20',
    rotation: '6deg',
  },
  {
    src: '/images/about-openbook.jpg',
    alt: 'Dolore magna aliqua open book',
    className: 'bottom-0 left-[18%] w-[42%] z-10',
    rotation: '-4deg',
  },
  {
    src: '/images/about-graduates.jpg',
    alt: 'Ut enim ad minim veniam graduates',
    className: 'bottom-[6%] right-[8%] w-[47%] z-30',
    rotation: '9deg',
  },
];

export const AboutSection: FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  return (
    <section id="about" className="relative bg-[#090607] pt-14 pb-0">
      <FallingBokeh />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div data-reveal className="eyebrow-line eyebrow-line-left">About Vinta Yearbook</div>

            <h2 data-words className="mt-5 font-serif text-[1.6rem] font-semibold leading-[1.16] text-white sm:text-3xl xl:text-4xl">
              Lorem Ipsum Dolor.
              <span className="mt-1 block">Consectetur Adipiscing Elit.</span>
            </h2>

            <p data-reveal className="mt-5 text-sm leading-relaxed sm:text-[15px] text-[#bfb4ab]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis.
            </p>

            <div data-reveal className="mt-8">
              <button
                type="button"
                onClick={onOpenAboutModal}
                className="btn-crimson inline-flex cursor-pointer items-center gap-2 rounded-md px-6 py-3 text-xs font-semibold tracking-wide text-white sm:text-sm"
              >
                <span>About Us</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative mx-auto aspect-[5/4] w-full max-w-[580px]">
              <div
                className="pointer-events-none absolute inset-8 rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(140,24,42,0.55) 0%, rgba(217,172,104,0.18) 55%, transparent 75%)',
                }}
              />
              {POLAROID_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  data-photo
                  className={`absolute hover:z-40 ${photo.className}`}
                >
                  <figure
                    className="polaroid-frame cursor-pointer rounded-[2px]"
                    style={{ transform: `rotate(${photo.rotation})` }}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#1a1315]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden pt-10 pb-14">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 46% at 50% 50%, rgba(154,24,46,0.24) 0%, rgba(154,24,46,0.09) 50%, rgba(154,24,46,0) 100%), linear-gradient(180deg, #090607 0%, #0d0508 14%, #17040a 40%, #23040b 72%, #2b040c 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article data-reveal className="rounded-xl border border-[#d9ac68]/22 bg-[#160b0e]/52 p-7 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-colors duration-200 hover:border-[#d9ac68]/38 sm:p-9">
              <h3 className="text-xs font-bold tracking-[0.22em] uppercase text-[#f4ebe3]">
                Our Mission
              </h3>
              <div className="mt-3 h-px w-10 bg-gradient-to-r from-[#d9ac68] to-transparent" />
              <p className="mt-4 text-sm leading-relaxed text-[#d6cac1]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat
                duis aute irure dolor.
              </p>
            </article>

            <article data-reveal className="rounded-xl border border-[#d9ac68]/22 bg-[#160b0e]/52 p-7 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition-colors duration-200 hover:border-[#d9ac68]/38 sm:p-9">
              <h3 className="text-xs font-bold tracking-[0.22em] uppercase text-[#f4ebe3]">
                Our Vision
              </h3>
              <div className="mt-3 h-px w-10 bg-gradient-to-r from-[#d9ac68] to-transparent" />
              <p className="mt-4 text-sm leading-relaxed text-[#d6cac1]">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
