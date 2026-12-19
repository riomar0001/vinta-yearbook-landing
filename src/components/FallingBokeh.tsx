import type { FC } from 'react';

interface LightLayer {
  readonly count: number;
  readonly minRadius: number;
  readonly maxRadius: number;
  readonly colors: string;
  readonly seconds: number;
}

// Must match the distance of the bokeh-fall keyframes, so the loop has no visible jump.
const TILE_HEIGHT = 480;

const SOFT = 'rgba(242,178,88,0.24) 30%, rgba(242,178,88,0.15) 60%, transparent';
const DUST = '#ffedc4 20%, rgba(240,180,92,0.6) 45%, transparent';

const LAYERS: readonly LightLayer[] = [
  { count: 9, minRadius: 20, maxRadius: 46, colors: SOFT, seconds: 44 },
  { count: 13, minRadius: 8, maxRadius: 20, colors: SOFT, seconds: 32 },
  { count: 72, minRadius: 1.2, maxRadius: 3.6, colors: DUST, seconds: 36 },
  { count: 58, minRadius: 1, maxRadius: 2.8, colors: DUST, seconds: 25 },
];

const fraction = (value: number) => value - Math.floor(value);

// Irrational steps spread the lights evenly without clumps, and the same way on every render.
const paintLayer = ({ count, minRadius, maxRadius, colors }: LightLayer, layer: number) =>
  Array.from({ length: count }, (_, index) => {
    const seed = index + 1 + layer * 17;
    const radius = minRadius + (maxRadius - minRadius) * fraction(seed * 0.7236) ** 2;
    const x = fraction(seed * 0.7549) * 100;
    const y = radius + fraction(seed * 0.5698) * (TILE_HEIGHT - radius * 2);
    return `radial-gradient(circle ${radius.toFixed(1)}px at ${x.toFixed(1)}% ${y.toFixed(0)}px, ${colors})`;
  }).join(', ');

const LAYER_STYLES = LAYERS.map((layer, index) => ({
  top: -TILE_HEIGHT,
  backgroundImage: paintLayer(layer, index),
  backgroundSize: `100% ${TILE_HEIGHT}px`,
  animationDuration: `${layer.seconds}s`,
}));

export const FallingBokeh: FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 -top-12 h-[250px] overflow-hidden sm:h-[520px]"
    style={{ maskImage: 'linear-gradient(180deg, transparent, #000 24%, rgba(0,0,0,0.5) 52%, transparent)' }}
  >
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_46%_at_42%_12%,rgba(204,124,40,0.2),transparent)]" />
    {LAYER_STYLES.map((style) => (
      <div
        key={style.animationDuration}
        className="bokeh-fall absolute inset-x-0 bottom-0 mix-blend-screen"
        style={style}
      />
    ))}
  </div>
);
