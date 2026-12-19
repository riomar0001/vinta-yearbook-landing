export const HERO_PHOTO = '/images/hero-yearbook.jpg';

// Counted from the start of navigation, so a slow load never waits any longer for it.
// shortcut: 4 s is for demos only, set it to 900 before launch.
const MIN_VISIBLE_MS = 4000;
const MAX_WAIT_MS = 6000;
const FADE_MS = 600;

const after = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const decodeHeroPhoto = async () => {
  const photo = new Image();
  photo.src = HERO_PHOTO;
  await photo.decode();
};

// A missing font or photo must not keep visitors out, so failures count as ready.
export const heroPhotoSettled = Promise.allSettled([decodeHeroPhoto()]);

const assets = Promise.allSettled([
  document.fonts.load('600 1em "Playfair Display"'),
  document.fonts.load('italic 600 1em "Playfair Display"'),
  document.fonts.load('400 1em "Plus Jakarta Sans"'),
  heroPhotoSettled,
]);

export const pageReady = Promise.all([
  Promise.race([assets, after(MAX_WAIT_MS)]),
  after(Math.max(0, MIN_VISIBLE_MS - performance.now())),
]);

export const dismissLoaderWhenReady = async (root: HTMLElement) => {
  const loader = document.getElementById('page-loader');
  const holdScroll = (event: WheelEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };
  loader?.addEventListener('wheel', holdScroll, { passive: false });

  await pageReady;
  root.inert = false;
  if (!loader) return;
  loader.style.pointerEvents = 'none';
  await loader.animate({ opacity: 0 }, { duration: FADE_MS, easing: 'ease-out', fill: 'forwards' })
    .finished;
  loader.remove();
};
