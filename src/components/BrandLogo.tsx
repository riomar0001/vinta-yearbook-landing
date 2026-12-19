import type { FC } from 'react';

interface BrandLogoProps {
  readonly compact?: boolean;
  readonly showEstablished?: boolean;
}

export const BrandLogo: FC<BrandLogoProps> = ({
  compact = false,
  showEstablished = false,
}) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex shrink-0 items-center justify-center ${
          compact ? 'h-10 w-7' : 'h-12 w-8'
        }`}
      >
        <img
          src="/images/vinta-logo.png"
          alt="Vinta Yearbook emblem"
          className="h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(166,30,52,0.45)]"
        />
      </div>
      <div className="flex flex-col text-left leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.02em] whitespace-nowrap text-[#f8f3ed] ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          Vinta Yearbook
        </span>
        <span className="mt-1 text-[11px] font-medium tracking-[0.04em] whitespace-nowrap text-[#c4b4a8]">
          University of Mindanao
        </span>
        {showEstablished ? (
          <span className="mt-1.5 text-[11px] tracking-[0.04em] text-[#d9ac68]">
            Established 2007
          </span>
        ) : null}
      </div>
    </div>
  );
};
