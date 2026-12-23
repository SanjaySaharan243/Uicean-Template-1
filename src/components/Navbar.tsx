import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/lentoData';

interface NavbarProps {
  activeSection: string;
  onOpenSignup: (plan?: 'free' | 'pro') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenSignup }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F9F8F6]/94 backdrop-blur-md border-b border-[#141413]/8'
          : 'bg-[#F9F8F6]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 h-[60px]">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-[20px] font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
        >
          Lento<span className="font-normal">°</span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/85 px-2 py-1.5 border border-[#141413]/7 shadow-[0_2px_12px_rgba(20,20,19,0.03)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#F2F0EC] text-[#141413]'
                    : 'text-[#5F5E58] hover:text-[#141413]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenSignup('free')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2.5 text-[13px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Start pacing</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413]/12 bg-white text-[#141413] hover:bg-[#F2F0EC] transition-colors"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#141413]/8 bg-[#F9F8F6] px-5 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-[#141413] hover:bg-[#F2F0EC] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSignup('free');
              }}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141413] px-5 py-3 text-[14px] font-medium text-[#F9F8F6] hover:bg-[#2A2927] transition-colors"
            >
              <span>Start pacing</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
