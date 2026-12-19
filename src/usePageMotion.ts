import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// A refresh starts at the top, so the hero intro is always seen from its beginning.
ScrollTrigger.clearScrollMemory('manual');

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

// clamp() keeps triggers near the page bottom reachable.
const REVEAL_START = 'clamp(top 88%)';
const ASSET_WAIT_MS = 1500;

const after = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Hidden states live here, not in CSS, so the page stays readable if this never runs.
const revealOnScroll = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
  const targets = gsap.utils.toArray<HTMLElement>(selector);
  if (targets.length === 0) return;
  gsap.set(targets, from);
  ScrollTrigger.batch(targets, {
    start: REVEAL_START,
    once: true,
    onEnter: (batch) => gsap.to(batch, to),
  });
};

// Shares GSAP's ticker so scroll-linked motion and the page move in the same frame.
// Lag smoothing stays on, unlike in the Lenis docs: without it a slow frame during
// loading would make the hero intro skip ahead.
const startSmoothScroll = () => {
  const lenis = new Lenis({ anchors: true });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
};

const riseWords = (heading: Element, vars: gsap.TweenVars) => {
  const split = SplitText.create(heading, { type: 'words', tag: 'span' });
  return gsap.from(split.words, {
    y: 28,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.06,
    onComplete: () => split.revert(),
    ...vars,
  });
};

const playHeroIntro = () => {
  const photo = document.querySelector<HTMLImageElement>('[data-hero-photo]');
  const title = document.querySelector('[data-hero-title]');
  if (!photo || !title) return undefined;

  const photoIn = gsap.from('[data-hero-frame]', {
    opacity: 0,
    scale: 1.08,
    duration: 2,
    ease: 'power2.out',
    paused: true,
    clearProps: 'opacity,transform',
  });

  const intro = gsap
    .timeline({ paused: true, defaults: { duration: 0.9, ease: 'power3.out' } })
    .from('[data-hero-nav]', { opacity: 0, y: -16, clearProps: 'opacity,transform' }, 0)
    .add(riseWords(title, {}), 0.25)
    .from(
      '[data-hero-item]',
      { opacity: 0, y: 24, stagger: 0.12, clearProps: 'opacity,transform' },
      0.2,
    )
    .from(
      '#home [data-wave-reveal]',
      { attr: { x: -1800 }, duration: 2, ease: 'power2.inOut' },
      0.4,
    );

  let cancelled = false;
  const playUnlessCancelled = (animation: gsap.core.Animation) => () => {
    if (!cancelled) animation.play();
  };

  // Start after fonts load so a late font swap cannot shift text mid-animation.
  const fonts = Promise.allSettled([
    document.fonts.load('600 1em "Playfair Display"'),
    document.fonts.load('italic 600 1em "Playfair Display"'),
    document.fonts.load('400 1em "Plus Jakarta Sans"'),
  ]);
  void Promise.race([fonts, after(ASSET_WAIT_MS)]).then(playUnlessCancelled(intro));
  // A failed decode still has to reveal the image so its alt text is not hidden.
  void photo.decode().then(playUnlessCancelled(photoIn), playUnlessCancelled(photoIn));

  return () => {
    cancelled = true;
  };
};

const drift = (target: string, trigger: string, vars: gsap.TweenVars) =>
  gsap.fromTo(
    target,
    { scale: 1.12 },
    {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom bottom', scrub: true },
      ...vars,
    },
  );

export const usePageMotion = (scope: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const stopSmoothScroll = startSmoothScroll();
        const cancelIntro = playHeroIntro();

        gsap.to('[data-hero-drift]', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
        });
        drift('[data-camera-drift]', '#schedules', {});
        drift('[data-campus-drift]', '[data-campus]', {});

        gsap.utils.toArray<HTMLElement>('[data-words]').forEach((heading) => {
          riseWords(heading, {
            scrollTrigger: { trigger: heading, start: REVEAL_START, once: true },
          });
        });

        revealOnScroll(
          '[data-reveal]',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.09,
            clearProps: 'opacity,transform',
          },
        );

        // Photos turn opaque early so the pile never looks see-through while it lands.
        revealOnScroll(
          '[data-photo]',
          { opacity: 0 },
          { opacity: 1, duration: 0.3, stagger: 0.12, clearProps: 'opacity' },
        );
        revealOnScroll(
          '[data-photo]',
          { y: 70, scale: 1.06, rotation: (index) => (index % 2 ? 12 : -12) },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.12,
            clearProps: 'transform',
          },
        );

        const line = { duration: 0.8, ease: 'power2.inOut', clearProps: 'transform' };
        revealOnScroll('[data-line="x"]', { scaleX: 0 }, { scaleX: 1, ...line });
        revealOnScroll(
          '[data-line="y"]',
          { scaleY: 0, transformOrigin: 'top' },
          { scaleY: 1, ...line, delay: 0.6, clearProps: 'transform,transformOrigin' },
        );

        gsap.utils.toArray<HTMLElement>('[data-art]').forEach((art) => {
          gsap.from(art, {
            opacity: 0,
            duration: 1.8,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: { trigger: art, start: 'top 75%', once: true },
          });
        });

        gsap.utils
          .toArray<SVGRectElement>('#schedules [data-wave-reveal]')
          .forEach((reveal) => {
            gsap.from(reveal, {
              attr: { x: -1800 },
              duration: 2,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: reveal.ownerSVGElement,
                start: 'clamp(top 92%)',
                once: true,
              },
            });
          });

        gsap.utils.toArray<HTMLElement>('[data-write]').forEach((word, index) => {
          gsap.fromTo(
            word,
            { clipPath: 'inset(-30% 110% -40% -10%)' },
            {
              clipPath: 'inset(-30% -10% -40% -10%)',
              duration: 1.2,
              delay: index * 0.8,
              ease: 'power1.inOut',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: word.parentElement, start: REVEAL_START, once: true },
            },
          );
        });

        return () => {
          stopSmoothScroll();
          cancelIntro?.();
        };
      });
    },
    { scope },
  );
};
