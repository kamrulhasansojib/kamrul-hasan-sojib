import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Link, useLocation, useNavigate } from '../lib/router';
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown
} from 'lucide-react';
import { ProfileData } from '../types';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NavbarProps {
  profile: ProfileData;
  onOpenContact: () => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenContact,
  isDarkMode = true,
  onToggleTheme
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAboutDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setAboutDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setAboutDropdownOpen(false);
    }, 150);
  };

  const navigateToSection = (hash: string) => {
    setAboutDropdownOpen(false);
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + hash);
    } else {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      window.location.hash = hash;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color] duration-150 ${
        scrolled
          ? 'bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-hairline'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-mono text-base font-medium tracking-tight text-ink-primary hover:opacity-75 transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/40 rounded-md"
        >
          &lt;Sojib /&gt;
        </Link>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-secondary whitespace-nowrap">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
              className={`flex items-center gap-1 py-1.5 hover:text-ink-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/40 rounded-md ${
                aboutDropdownOpen ? 'text-ink-primary' : ''
              }`}
              aria-expanded={aboutDropdownOpen}
              aria-haspopup="true"
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 stroke-[1.5] transition-transform duration-150 ${
                  aboutDropdownOpen ? 'rotate-180 text-ink-primary' : 'text-ink-muted'
                }`}
              />
            </button>

            <AnimatePresence>
              {aboutDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="absolute top-full left-0 mt-2 w-44 p-1.5 rounded-xl surface-card shadow-lg z-50 origin-top-left"
                >
                  <button
                    type="button"
                    onClick={() => navigateToSection('#about')}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-normal text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] transition-colors duration-150 cursor-pointer"
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToSection('#experience')}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-normal text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] transition-colors duration-150 cursor-pointer"
                  >
                    Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToSection('#education')}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-normal text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] transition-colors duration-150 cursor-pointer"
                  >
                    Education
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToSection('#certifications')}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-normal text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] transition-colors duration-150 cursor-pointer"
                  >
                    Certifications
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('#skills')}
            className="hover:text-ink-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Skills
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('#services')}
            className="hover:text-ink-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('#projects')}
            className="hover:text-ink-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Projects
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('#contact')}
            className="hover:text-ink-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Theme switcher + primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-lg surface-card hover:bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary transition-colors duration-150 cursor-pointer flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/40"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 stroke-[1.5]" />
              ) : (
                <Moon className="w-4 h-4 stroke-[1.5]" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenContact}
            className="btn-primary px-4 py-2 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/40"
          >
            Hire me
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-lg surface-card text-ink-secondary hover:text-ink-primary flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 stroke-[1.5]" />
              ) : (
                <Moon className="w-4 h-4 stroke-[1.5]" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-9 h-9 rounded-lg surface-card text-ink-primary flex items-center justify-center shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[1.5]" />
            ) : (
              <Menu className="w-4 h-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="lg:hidden border-t border-hairline bg-[var(--bg-canvas)] overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (location.pathname !== '/') {
                    navigate('/');
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="w-full text-left py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
              >
                Home
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="w-full flex items-center justify-between py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
                >
                  <span>About</span>
                  <ChevronDown
                    className={`w-4 h-4 stroke-[1.5] text-ink-muted transition-transform duration-150 ${
                      mobileAboutOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileAboutOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="pl-4 pb-2 space-y-1 border-l border-hairline ml-1 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => navigateToSection('#about')}
                        className="block w-full text-left py-1.5 text-sm text-ink-secondary hover:text-ink-primary cursor-pointer"
                      >
                        Overview
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToSection('#experience')}
                        className="block w-full text-left py-1.5 text-sm text-ink-secondary hover:text-ink-primary cursor-pointer"
                      >
                        Experience
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToSection('#education')}
                        className="block w-full text-left py-1.5 text-sm text-ink-secondary hover:text-ink-primary cursor-pointer"
                      >
                        Education
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToSection('#certifications')}
                        className="block w-full text-left py-1.5 text-sm text-ink-secondary hover:text-ink-primary cursor-pointer"
                      >
                        Certifications
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => navigateToSection('#skills')}
                className="w-full text-left py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
              >
                Skills
              </button>

              <button
                type="button"
                onClick={() => navigateToSection('#services')}
                className="w-full text-left py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
              >
                Services
              </button>

              <button
                type="button"
                onClick={() => navigateToSection('#projects')}
                className="w-full text-left py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
              >
                Projects
              </button>

              <button
                type="button"
                onClick={() => navigateToSection('#contact')}
                className="w-full text-left py-2.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
              >
                Contact
              </button>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="btn-primary w-full py-2.5 rounded-lg text-sm font-medium text-center cursor-pointer"
                >
                  Hire me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full bg-neutral-900/85 dark:bg-white/90 origin-left"
        aria-hidden="true"
      />
    </header>
  );
};
