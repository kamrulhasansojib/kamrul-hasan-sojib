import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from '../lib/router';
import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const [time, setTime] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    if (href === '#') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        scrollToTop();
      }
      return;
    }

    if (location.pathname !== '/') {
      navigate('/' + href);
    } else {
      const targetId = href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="surface-canvas text-ink-secondary">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-hairline">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="font-mono font-medium text-lg text-ink-primary hover:text-accent transition-colors duration-150 cursor-pointer"
            >
              &lt;Sojib /&gt;
            </button>

            <p className="text-ink-secondary text-sm max-w-sm leading-relaxed">
              {profile.role} building fast, responsive React applications, clean UI systems, and reliable REST API integrations.
            </p>
          </div>

          {/* Quick Navigation Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-medium text-ink-muted">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-ink-secondary hover:text-ink-primary transition-colors duration-150 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-medium text-ink-muted">
              Connect
            </h4>

            <div className="flex items-center gap-2">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-9 h-9 rounded-lg flex items-center justify-center"
                  aria-label="GitHub profile"
                >
                  <Github className="w-4 h-4 stroke-[1.5]" />
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-9 h-9 rounded-lg flex items-center justify-center"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4 h-4 stroke-[1.5]" />
                </a>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-secondary w-9 h-9 rounded-lg flex items-center justify-center"
                  aria-label="Send email"
                >
                  <Mail className="w-4 h-4 stroke-[1.5]" />
                </a>
              )}
            </div>

            {time && (
              <div className="text-xs text-ink-muted font-mono tabular-nums flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 stroke-[1.5] shrink-0" />
                <span>Local time · {time}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="tabular-nums">
            © {new Date().getFullYear()} {profile.name}
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-secondary inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer active:scale-[0.98]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
