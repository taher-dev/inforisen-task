import { useEffect, useState } from 'react';

interface HeaderProps {
  isLightMode: boolean;
  onToggleTheme: () => void;
  onOpenSignUp: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Service', href: '#services' },
  { label: 'API', href: '#features' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Blog', href: '#blogs' },
];

export function Header({ isLightMode, onToggleTheme, onOpenSignUp }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileHeaderHidden, setMobileHeaderHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const mobileViewport = window.matchMedia('(max-width: 1023px)');

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!mobileViewport.matches || mobileMenuOpen || currentScrollY <= 88) {
        setMobileHeaderHidden(false);
      } else if (currentScrollY > previousScrollY + 4) {
        setMobileHeaderHidden(true);
      } else if (currentScrollY < previousScrollY - 4) {
        setMobileHeaderHidden(false);
      }

      previousScrollY = currentScrollY;
    };

    const handleResize = () => {
      if (!mobileViewport.matches) {
        setMobileHeaderHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-white/[0.04] bg-[#ffffff0a] backdrop-blur-md transition-transform duration-300 ${
          mobileHeaderHidden ? '-translate-y-full lg:translate-y-0' : ''
        }`}
        data-node-id="1:12089"
      >
        <div className="section-container flex h-[88px] items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="font-inter text-[24px] font-extrabold leading-none tracking-tight text-white shrink-0"
          data-node-id="1:12291"
        >
          Inforisen
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-[36px] font-geist text-[14px] font-normal text-[#f7f2f2] lg:flex"
          data-node-id="1:12111"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="leading-[1.5] transition-colors hover:text-[#ff8a3d] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Sign Up + Theme Toggle */}
        <div className="flex items-center gap-[20px] shrink-0" data-node-id="1:12118">
          <button
            type="button"
            onClick={onOpenSignUp}
            className="flex cursor-pointer items-center gap-[6px] font-geist text-[14px] font-semibold text-[#f7f2f2] transition-colors hover:text-[#ff8a3d]"
            data-node-id="1:12119"
          >
            <img
              src="/assets/shared/icons/header-account.svg"
              alt=""
              className="h-[16px] w-[16px] shrink-0"
            />
            <span className="leading-[1.5] whitespace-nowrap">Sign Up</span>
          </button>

          {/* Figma Sky/Sun Toggle Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLightMode ? 'Switch to dark mode' : 'Switch to light mode'}
            className="relative h-[32px] w-[62px] shrink-0 cursor-pointer overflow-hidden rounded-[100px] bg-[#f7f2f2] transition-transform active:scale-95"
            data-node-id="1:12123"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[32px] w-[62px] -scale-y-100 rotate-180">
                <div className="relative h-[32px] w-[62px] overflow-hidden">
                  <img
                    alt=""
                    src="/assets/sections/header/theme-toggle-sky.webp"
                    className="absolute left-0 top-[-136.3%] h-[346.67%] w-full max-w-none"
                  />
                </div>
              </div>
            </div>
            <div
              className={`absolute top-[2px] size-[28px] transition-all duration-300 ${
                isLightMode ? 'left-[2px]' : 'left-[32px]'
              }`}
              data-node-id="1:12125"
            >
              <div className="absolute inset-[-17.12%_-34.25%_-51.37%_-34.25%]">
                <img
                  alt=""
                  src="/assets/sections/header/theme-toggle-sun.webp"
                  className="block size-full max-w-none"
                  width={47.179}
                  height={47.179}
                />
              </div>
            </div>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 text-white lg:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-current transition-transform duration-200 ${
                mobileMenuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-opacity duration-200 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-transform duration-200 ${
                mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 bg-black/70 px-6 py-4 shadow-xl shadow-black/30 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-3 font-geist text-[14px] text-[#f7f2f2]">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 transition-colors hover:text-[#ff8a3d]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-black/55 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
}
