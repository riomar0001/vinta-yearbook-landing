import { useEffect, useRef, type FC } from 'react';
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
    <div data-hero-drift className="absolute inset-0 -z-20">
      <div data-hero-frame className="relative h-full w-full">
        <img
          ref={photoRef}
          data-hero-photo
          src="/images/hero-yearbook.jpg"
          alt="Vinta Yearbook maroon leather hardcover embossed in gold illuminated by a brass desk lamp on a walnut study desk"
          className="h-full w-full object-cover object-center lg:object-[62%_center]"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
        />
      </div>
    </div>
  );
};
