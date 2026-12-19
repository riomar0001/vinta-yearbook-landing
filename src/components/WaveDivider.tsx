import type { FC } from 'react';

interface WaveDividerProps {
  readonly variant: 'hero-to-about' | 'theme-to-schedules' | 'schedules-to-staff';
}

interface WaveRevealMaskProps {
  readonly id: string;
}

// The rect is wider than the wave so its faded tail gives the reveal a soft edge.
const WaveRevealMask: FC<WaveRevealMaskProps> = ({ id }) => (
  <>
    <linearGradient id={`${id}Fade`}>
      <stop offset="80%" stopColor="#fff" />
      <stop offset="100%" stopColor="#fff" stopOpacity="0" />
    </linearGradient>
    <mask id={id} maskUnits="userSpaceOnUse" x="0" y="-20" width="1440" height="180">
      <rect data-wave-reveal x="0" y="-20" width="1800" height="180" fill={`url(#${id}Fade)`} />
    </mask>
  </>
);

export const WaveDivider: FC<WaveDividerProps> = ({ variant }) => {
  if (variant === 'hero-to-about') {
    return (
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 w-full overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-[54px] w-full sm:h-[78px] lg:h-[96px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroRibbonFill" x1="0" y1="60" x2="1440" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#560c1b" />
              <stop offset="20%" stopColor="#7a1326" />
              <stop offset="55%" stopColor="#560c1b" />
              <stop offset="100%" stopColor="#3d0611" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroGoldGlow" x1="120" y1="70" x2="1320" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d9ac68" stopOpacity="0.15" />
              <stop offset="38%" stopColor="#f0cfa0" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#d9ac68" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#d9ac68" stopOpacity="0" />
            </linearGradient>
            <filter id="softGoldBlur" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
            <WaveRevealMask id="heroReveal" />
          </defs>
          <path
            d="M0 58C260 114 560 102 860 58C1095 24 1290 30 1440 52V120H0V58Z"
            fill="#090607"
          />
          <g mask="url(#heroReveal)">
            <path
              d="M0 22C260 82 560 80 860 42C1095 14 1290 26 1440 52C1290 30 1095 24 860 58C560 102 260 114 0 58V22Z"
              fill="url(#heroRibbonFill)"
            />
            <path
              d="M0 58C260 114 560 102 860 58C1095 24 1290 30 1440 52"
              stroke="url(#heroGoldGlow)"
              strokeWidth="3"
              strokeOpacity="0.5"
              filter="url(#softGoldBlur)"
            />
            <path
              d="M0 58C260 114 560 102 860 58C1095 24 1290 30 1440 52"
              stroke="url(#heroGoldGlow)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'theme-to-schedules') {
    return (
      <div
        className="pointer-events-none absolute inset-x-0 -top-px z-20 w-full overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-[68px] w-full sm:h-[96px] lg:h-[120px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="themeTopFill" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#210309" />
              <stop offset="50%" stopColor="#2e050d" />
              <stop offset="100%" stopColor="#210309" />
            </linearGradient>
            <linearGradient id="themeGoldEdge" x1="100" y1="30" x2="1320" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d9ac68" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#f0cfa0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#d9ac68" stopOpacity="0.1" />
            </linearGradient>
            <filter id="themeBlur" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <WaveRevealMask id="themeReveal" />
          </defs>
          <path
            d="M0 0H1440V64C1285 110 1095 118 845 78C560 30 265 14 0 66V0Z"
            fill="#26040b"
          />
          <g mask="url(#themeReveal)">
            <path
              d="M0 66C265 14 560 30 845 78C1095 118 1285 110 1440 64"
              stroke="url(#themeGoldEdge)"
              strokeWidth="3"
              strokeOpacity="0.5"
              filter="url(#themeBlur)"
            />
            <path
              d="M0 66C265 14 560 30 845 78C1095 118 1285 110 1440 64"
              stroke="url(#themeGoldEdge)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-0 -bottom-px z-20 w-full overflow-hidden leading-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-[68px] w-full sm:h-[98px] lg:h-[122px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="schedRibbon" x1="0" y1="60" x2="1440" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3d0611" stopOpacity="0" />
            <stop offset="45%" stopColor="#560c1b" />
            <stop offset="80%" stopColor="#7a1326" />
            <stop offset="100%" stopColor="#560c1b" />
          </linearGradient>
          <linearGradient id="schedGoldEdge" x1="120" y1="40" x2="1280" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d9ac68" stopOpacity="0" />
            <stop offset="35%" stopColor="#d9ac68" stopOpacity="0.45" />
            <stop offset="62%" stopColor="#f0cfa0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d9ac68" stopOpacity="0.15" />
          </linearGradient>
          <filter id="schedBlur" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <WaveRevealMask id="schedReveal" />
        </defs>
        <path
          d="M0 44C260 8 560 44 850 86C1105 122 1295 104 1440 50V135H0V44Z"
          fill="#090607"
        />
        <g mask="url(#schedReveal)">
          <path
            d="M0 44C260 4 560 30 850 66C1105 96 1295 70 1440 10V50C1295 104 1105 122 850 86C560 44 260 8 0 44Z"
            fill="url(#schedRibbon)"
          />
          <path
            d="M0 44C260 8 560 44 850 86C1105 122 1295 104 1440 50"
            stroke="url(#schedGoldEdge)"
            strokeWidth="3"
            strokeOpacity="0.5"
            filter="url(#schedBlur)"
          />
          <path
            d="M0 44C260 8 560 44 850 86C1105 122 1295 104 1440 50"
            stroke="url(#schedGoldEdge)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
};
