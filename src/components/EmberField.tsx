import { useEffect, useRef, type FC } from 'react';
import { MOTION_OK } from '../usePageMotion';

interface Swarm {
  readonly art: HTMLCanvasElement;
  readonly count: number;
  readonly center: readonly [x: number, y: number];
  readonly reach: readonly [x: number, y: number];
  readonly size: readonly [min: number, max: number];
  readonly alpha: readonly [min: number, max: number];
}

interface Ember {
  readonly art: HTMLCanvasElement;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly alpha: number;
  readonly phase: number;
  readonly pace: number;
}

const SPRITE = 128;
const FALL_DISTANCE = 0.16;
const CRIMSON = '240,42,84';
const ROSE = '255,120,140';
const CHAMPAGNE = '236,208,168';

const between = ([min, max]: readonly [number, number]) => min + Math.random() * (max - min);
const bell = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;

const paintSprite = (paint: (brush: CanvasRenderingContext2D) => void) => {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = SPRITE;
  const brush = sprite.getContext('2d');
  if (brush) paint(brush);
  return sprite;
};

const glow = (stops: readonly (readonly [at: number, color: string])[]) =>
  paintSprite((brush) => {
    const half = SPRITE / 2;
    const gradient = brush.createRadialGradient(half, half, 0, half, half, half);
    stops.forEach(([at, color]) => gradient.addColorStop(at, color));
    brush.fillStyle = gradient;
    brush.fillRect(0, 0, SPRITE, SPRITE);
  });

// Six sides, like the blades of a camera lens. Stacked outlines give a soft edge,
// because canvas blur filters do not work in Safari.
const hexagon = (color: string) =>
  paintSprite((brush) => {
    brush.translate(SPRITE / 2, SPRITE / 2);
    brush.fillStyle = `rgba(${color},0.17)`;
    for (let radius = 46; radius >= 36; radius -= 2) {
      brush.beginPath();
      for (let side = 0; side < 6; side += 1) {
        const angle = (side * Math.PI) / 3 + 0.35;
        brush.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      }
      brush.fill();
    }
  });

const createEmbers = (isNarrow: boolean): readonly Ember[] => {
  const spark = glow([[0, '#fff'], [0.16, '#fff2d8'], [0.3, `rgba(${CHAMPAGNE},0.4)`], [1, `rgba(${CHAMPAGNE},0)`]]);
  const ember = glow([[0, `rgba(${ROSE},1)`], [0.3, `rgba(${CRIMSON},0.95)`], [0.44, `rgba(${CRIMSON},0.3)`], [1, `rgba(${CRIMSON},0)`]]);
  const paleHexagon = hexagon(CHAMPAGNE);
  const crimsonHexagon = hexagon(CRIMSON);
  const roseHexagon = hexagon(ROSE);

  const swarms: readonly Swarm[] = [
    { art: paleHexagon, count: 12, center: [0.3, 0.16], reach: [0.26, 0.14], size: [7, 18], alpha: [0.1, 0.32] },
    { art: spark, count: 46, center: [0.34, 0.14], reach: [0.34, 0.12], size: [1.2, 4.4], alpha: [0.35, 1] },
    { art: crimsonHexagon, count: 40, center: [0.82, 0.62], reach: [0.2, 0.36], size: [7, 22], alpha: [0.16, 0.55] },
    { art: crimsonHexagon, count: 16, center: [0.2, 0.62], reach: [0.2, 0.34], size: [6, 15], alpha: [0.1, 0.3] },
    { art: ember, count: 170, center: [0.5, 0.84], reach: [0.46, 0.16], size: [2, 6.4], alpha: [0.4, 1] },
    { art: ember, count: 90, center: [0.84, 0.55], reach: [0.18, 0.4], size: [1.8, 5.4], alpha: [0.35, 1] },
    { art: ember, count: 60, center: [0.18, 0.6], reach: [0.16, 0.34], size: [1.6, 4.6], alpha: [0.3, 0.9] },
    { art: roseHexagon, count: 5, center: [0.85, 0.28], reach: [0.1, 0.16], size: [16, 30], alpha: [0.25, 0.55] },
  ];

  return swarms.flatMap(({ art, count, center, reach, size, alpha }) =>
    Array.from({ length: isNarrow ? Math.ceil(count / 2) : count }, () => ({
      art,
      x: center[0] + bell() * reach[0],
      y: center[1] + bell() * reach[1],
      size: between(size),
      alpha: between(alpha),
      phase: Math.random(),
      pace: between([0.02, 0.05]),
    })),
  );
};

export const EmberField: FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const embers = createEmbers(window.innerWidth < 640);
    const isMoving = window.matchMedia(MOTION_OK).matches;
    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = (time: number) => {
      const seconds = time / 1000;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';
      for (const { art, x, y, size, alpha, phase, pace } of embers) {
        const life = (phase + seconds * pace) % 1;
        const sway = Math.sin(seconds * pace * 9 + phase * 40) * 0.006;
        const twinkle = 0.75 + 0.25 * Math.sin(seconds * pace * 40 + phase * 70);
        context.globalAlpha = alpha * twinkle * Math.min(1, life * 5, (1 - life) * 5);
        context.drawImage(
          art,
          (x + sway) * width - size * 1.5,
          (y + (life - 0.5) * FALL_DISTANCE) * height - size * 1.5,
          size * 3,
          size * 3,
        );
      }
    };
    const play = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(play);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);
      draw(performance.now());
    });
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting && isMoving) frame = requestAnimationFrame(play);
    });
    resize.observe(canvas);
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-[42%] -inset-y-[24%] [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"
      style={{
        background:
          'radial-gradient(ellipse 44% 60% at 76% 60%, rgba(206,24,64,0.6), rgba(156,20,50,0.24) 50%, transparent), radial-gradient(ellipse 50% 50% at 34% 64%, rgba(130,18,46,0.42), transparent)',
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
};
