import type { FC } from 'react';
import { NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#footer',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#footer',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#footer',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#footer',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
] as const;

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0cfa0]';

export const Footer: FC = () => {
  return (
    <footer id="footer">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pt-24 pb-16 text-center sm:px-8 sm:pt-32 sm:pb-20">
        <p className="font-script text-4xl leading-[1.15] [word-spacing:0.15em] text-[#f8f3ed] drop-shadow-[0_3px_16px_rgba(0,0,0,0.8)] sm:text-5xl lg:text-6xl">
          <span data-write className="inline-block">Transcend</span>{' '}
          <span data-write className="inline-block">Behind Pages</span>
        </p>
        <p data-reveal className="mt-4 text-sm leading-relaxed text-balance text-[#dfd5cd] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-base">
          The official collegiate yearbook of the University of Mindanao
        </p>

        <nav data-reveal aria-label="Footer navigation" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`inline-block py-3 text-sm font-medium text-[#f5ede6] decoration-[#d9ac68] underline-offset-[6px] hover:underline ${FOCUS_RING}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div data-reveal className="mt-6 flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              aria-label={social.name}
              className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#090607]/55 text-[#f5ede6] transition-colors hover:border-[#d9ac68] hover:bg-[#7f1426] ${FOCUS_RING}`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="flex flex-col items-center gap-5 border-t border-white/12 py-7 text-center text-xs text-[#b5a89e] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <BrandLogo compact showEstablished />
          <p>Copyright © 2026 Vinta Yearbook, University of Mindanao</p>
          <div className="flex items-center gap-6 lg:justify-self-end">
            <a href="#footer" className={`py-3.5 transition-colors hover:text-[#f0cfa0] ${FOCUS_RING}`}>
              Privacy Policy
            </a>
            <a href="#footer" className={`py-3.5 transition-colors hover:text-[#f0cfa0] ${FOCUS_RING}`}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
