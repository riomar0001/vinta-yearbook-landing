import { useEffect, useState, type FC } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  readonly onOpenScheduleModal: () => void;
}

export const Navbar: FC<NavbarProps> = ({ onOpenScheduleModal }) => {
  const [activeHash, setActiveHash] = useState<string>('#home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const id = sectionIds[i];
        if (!id) continue;
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 140) {
          setActiveHash(`#${id}`);
          return;
        }
      }
      setActiveHash('#home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-[#0b0708]/92 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#090607]/95 via-[#090607]/60 to-transparent'
      }`}
    >
      <div data-hero-nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" onClick={() => handleLinkClick('#home')} aria-label="Vinta Yearbook Home">
          <BrandLogo compact />
        </a>

        <nav className="hidden items-center gap-9 lg:flex xl:gap-11" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-2.5 text-[13px] whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0cfa0] ${
                  isActive ? 'text-[#f0cfa0]' : 'text-[#d6cac0] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -inset-x-2 bottom-1 h-px bg-gradient-to-r from-transparent via-[#d9ac68] to-transparent transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="btn-crimson inline-flex cursor-pointer items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold tracking-wide text-white"
          >
            <span>Login to Portal</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        inert={!mobileOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden bg-[#0d080a]/98">
          <nav className="flex flex-col gap-3 border-t border-white/10 px-6 py-5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  activeHash === link.href
                    ? 'bg-[#7f1426]/30 text-white'
                    : 'text-[#cfc5bc] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenScheduleModal();
              }}
              className="btn-crimson mt-2 inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Login to Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
