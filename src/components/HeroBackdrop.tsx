import { useEffect, useRef, type FC } from 'react';
import { HERO_PHOTO } from '../pageLoader';
import { MOTION_OK } from '../usePageMotion';

export const HeroBackdrop: FC = () => {
  const photoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    const canvas = canvasRef.current;
    if (!photo || !canvas || !window.matchMedia(MOTION_OK).matches) return;

    const controller = new AbortController();
    let stop: (() => void) | undefined;

    const start = async () => {
      await photo.decode();
      const { startHeroScene } = await import('../heroScene');
      if (controller.signal.aborted) return;
      stop = await startHeroScene(canvas, photo, controller.signal);
      if (controller.signal.aborted) stop();
    };
    start().catch((error: unknown) => {
      console.warn('The 3D hero could not start, so the photo stays in place.', error);
    });

    return () => {
      controller.abort();
      stop?.();
    };
  }, []);

  return (
    <div data-hero-drift className="absolute inset-x-0 top-0 -z-20 h-full max-lg:portrait:h-[46svh]">
      <div data-hero-frame className="relative h-full w-full">
        <img
          ref={photoRef}
          src={HERO_PHOTO}
          alt="Vinta Yearbook maroon leather hardcover embossed in gold illuminated by a brass desk lamp on a walnut study desk"
          className="h-full w-full object-cover object-center max-lg:portrait:object-[88%_center] lg:object-[62%_center]"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-px hidden max-lg:portrait:block"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,6,7,0.7) 0%, rgba(9,6,7,0.1) 26%, rgba(9,6,7,0) 55%, rgba(9,6,7,0.7) 84%, #090607 100%)',
        }}
      />
    </div>
  );
};
