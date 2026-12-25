import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Facebook,
  Mail,
  MapPin
} from 'lucide-react';
import {
  ProfileData,
  ImageCropStyle,
  BackgroundPattern,
  AccentGradient,
  TechBadge
} from '../types';
import { defaultTechBadges } from '../data/portfolioData';
import { resolveImageUrl } from '../utils/imageUtils';
import { AnimatedCounter, EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface HeroSectionProps {
  profile: ProfileData;
  cropStyle?: ImageCropStyle;
  backgroundPattern?: BackgroundPattern;
  accentGradient?: AccentGradient;
  badges?: TechBadge[];
  portraitImage?: string;
  onOpenContact: () => void;
  onBadgeClick?: (badgeName: string) => void;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO }
  }
};

const BLOB_SHAPES = [
  '58% 42% 46% 54% / 48% 44% 56% 52%',
  '46% 54% 58% 42% / 54% 48% 52% 46%',
  '52% 48% 42% 58% / 44% 56% 48% 52%',
  '58% 42% 46% 54% / 48% 44% 56% 52%'
];

interface OrbitSlot {
  ring: 'outer' | 'middle' | 'inner';
  initialDeg: number;
  duration: number;
  glowColor: string;
}

const ORBIT_DURATION = 38;

const ORBIT_SLOTS: OrbitSlot[] = [
  { ring: 'outer', initialDeg: 0, duration: ORBIT_DURATION, glowColor: 'rgba(34, 197, 94, 0.38)' },     // Top (MongoDB)
  { ring: 'middle', initialDeg: 60, duration: ORBIT_DURATION, glowColor: 'rgba(59, 130, 246, 0.38)' },   // Top-Right (C++)
  { ring: 'inner', initialDeg: 120, duration: ORBIT_DURATION, glowColor: 'rgba(34, 211, 238, 0.38)' },   // Bottom-Right (React)
  { ring: 'outer', initialDeg: 180, duration: ORBIT_DURATION, glowColor: 'rgba(234, 179, 8, 0.38)' },    // Bottom (Python)
  { ring: 'middle', initialDeg: 240, duration: ORBIT_DURATION, glowColor: 'rgba(16, 185, 129, 0.38)' },  // Bottom-Left (Node.js)
  { ring: 'inner', initialDeg: 300, duration: ORBIT_DURATION, glowColor: 'rgba(56, 189, 248, 0.38)' }    // Top-Left (Docker)
];

const BADGE_ORDER = ['mongodb', 'cplusplus', 'react', 'python', 'nodejs', 'docker'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  badges = defaultTechBadges,
  portraitImage = '/assets/aistudio/photo_2026-12-17_23-05-51_200a4943.jpg',
  onOpenContact,
  onBadgeClick
}) => {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const sourceBadges = badges && badges.length > 0 ? badges : defaultTechBadges;
  const orderedBadges = BADGE_ORDER.map((id, idx) => {
    const found = sourceBadges.find((b) => b.id === id) || sourceBadges[idx % sourceBadges.length];
    return found;
  });

  const getRingSizeClass = (ring: OrbitSlot['ring']) => {
    switch (ring) {
      case 'outer':
        return 'w-[308px] h-[308px] sm:w-[468px] sm:h-[468px] lg:w-[492px] lg:h-[492px]';
      case 'middle':
        return 'w-[270px] h-[270px] sm:w-[410px] sm:h-[410px] lg:w-[430px] lg:h-[430px]';
      case 'inner':
        return 'w-[232px] h-[232px] sm:w-[352px] sm:h-[352px] lg:w-[368px] lg:h-[368px]';
    }
  };

  return (
    <section className="relative surface-canvas border-b border-hairline pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Subtle Architectural Dot-Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 30%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 30%, #000 35%, transparent 100%)'
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Asymmetric Split: Copy left (6 cols) / Orbiting Blob Portrait right (6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Text Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col items-start text-left order-last lg:order-first"
          >
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs text-ink-secondary mb-4 tabular-nums"
            >
              {profile.role} · {profile.internshipType || 'Open to freelance'}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[52px] font-semibold text-ink-primary tracking-tight leading-[1.1] mb-4"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-ink-primary font-normal leading-snug max-w-xl mb-4"
            >
              {profile.tagline.replace(/\.$/, '')}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base text-ink-secondary leading-relaxed max-w-xl mb-8 font-normal"
            >
              {profile.bio}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-8">
              <button
                type="button"
                onClick={onOpenContact}
                className="group btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#projects"
                className="btn-secondary inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
              >
                View projects
              </a>

              <a
                href={
                  profile.resumeUrl && profile.resumeUrl !== '#'
                    ? profile.resumeUrl
                    : 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
                }
                download="Kamrul_Hasan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 stroke-[1.5] transition-transform duration-150 group-hover:translate-y-0.5" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-5 pt-6 border-t border-hairline w-full max-w-xl"
            >
              <div className="flex items-center gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="w-9 h-9 rounded-lg surface-card hover:bg-[var(--bg-raised)] hover:-translate-y-0.5 text-ink-secondary hover:text-ink-primary transition-all duration-150 flex items-center justify-center"
                >
                  <Github className="w-4 h-4 stroke-[1.5]" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="w-9 h-9 rounded-lg surface-card hover:bg-[var(--bg-raised)] hover:-translate-y-0.5 text-ink-secondary hover:text-ink-primary transition-all duration-150 flex items-center justify-center"
                >
                  <Linkedin className="w-4 h-4 stroke-[1.5]" />
                </a>
                {profile.facebookUrl && (
                  <a
                    href={profile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook profile"
                    title="Facebook"
                    className="w-9 h-9 rounded-lg surface-card hover:bg-[var(--bg-raised)] hover:-translate-y-0.5 text-ink-secondary hover:text-ink-primary transition-all duration-150 flex items-center justify-center"
                  >
                    <Facebook className="w-4 h-4 stroke-[1.5]" />
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email directly"
                  title="Email"
                  className="w-9 h-9 rounded-lg surface-card hover:bg-[var(--bg-raised)] hover:-translate-y-0.5 text-ink-secondary hover:text-ink-primary transition-all duration-150 flex items-center justify-center"
                >
                  <Mail className="w-4 h-4 stroke-[1.5]" />
                </a>
              </div>

              <span className="text-ink-muted hidden sm:inline" aria-hidden="true">
                ·
              </span>

              <div className="flex items-center gap-2 text-sm text-ink-secondary">
                <MapPin className="w-4 h-4 stroke-[1.5] text-ink-muted shrink-0" />
                <span>{profile.location}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Orbiting Tech Portrait Stage */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end order-first lg:order-last">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative flex items-center justify-center w-[336px] h-[336px] sm:w-[492px] sm:h-[492px] lg:w-[516px] lg:h-[516px] select-none"
            >
              {/* Soft Ambient White/Silver Backdrop Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full opacity-25 dark:opacity-35 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 45% 45%, rgba(255, 255, 255, 0.14), rgba(226, 232, 240, 0.06) 48%, transparent 74%)'
                }}
              />

              {/* 3 Concentric Orbital Track Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[308px] h-[308px] sm:w-[468px] sm:h-[468px] lg:w-[492px] lg:h-[492px] rounded-full border border-slate-900/15 dark:border-white/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[270px] h-[270px] sm:w-[410px] sm:h-[410px] lg:w-[430px] lg:h-[430px] rounded-full border border-slate-900/20 dark:border-white/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[232px] h-[232px] sm:w-[352px] sm:h-[352px] lg:w-[368px] lg:h-[368px] rounded-full border border-slate-900/15 dark:border-white/25"
              />

              {/* Orbiting Tech Stack Badges (Synchronized orbital speed with 60° separation to prevent collision) */}
              {orderedBadges.map((badge, index) => {
                const slot = ORBIT_SLOTS[index];
                const isHovered = hoveredBadge === badge.id;

                return (
                  <motion.div
                    key={badge.id}
                    aria-hidden="false"
                    className={`pointer-events-none absolute ${getRingSizeClass(slot.ring)}`}
                    initial={{ rotate: slot.initialDeg }}
                    animate={{ rotate: slot.initialDeg + 360 }}
                    transition={{
                      duration: slot.duration,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  >
                    {/* Anchor at Top-Center of the Rotating Ring (12 o'clock before initialDeg offset) */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                      {/* Counter-rotate so icon stays upright */}
                      <motion.div
                        initial={{ rotate: -slot.initialDeg }}
                        animate={{ rotate: -slot.initialDeg - 360 }}
                        transition={{
                          duration: slot.duration,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                      >
                        <motion.button
                          type="button"
                          onClick={() => onBadgeClick?.(badge.name)}
                          onMouseEnter={() => setHoveredBadge(badge.id)}
                          onMouseLeave={() => setHoveredBadge(null)}
                          whileHover={{ scale: 1.18 }}
                          whileTap={{ scale: 0.94 }}
                          aria-label={badge.name}
                          title={badge.name}
                          className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 dark:bg-[#11151d]/95 border border-slate-300/80 dark:border-white/20 shadow-[0_6px_20px_rgba(15,23,42,0.12)] hover:shadow-[0_8px_26px_rgba(15,23,42,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.26)] dark:hover:shadow-[0_0_28px_rgba(255,255,255,0.45)] flex items-center justify-center p-2 sm:p-2.5 backdrop-blur-md cursor-pointer transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          {badge.imageUrl && (
                            <img
                              src={badge.imageUrl}
                              alt={badge.name}
                              className="w-full h-full object-contain"
                            />
                          )}
                          {isHovered && (
                            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[var(--bg-surface)] border border-hairline text-[10px] font-mono text-ink-primary whitespace-nowrap shadow-md">
                              {badge.name}
                            </span>
                          )}
                        </motion.button>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Central Organic Morphing Blob Portrait with Subtle Low-White Rim */}
              <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="relative z-10 w-[186px] h-[186px] sm:w-[278px] sm:h-[278px] lg:w-[292px] lg:h-[292px]"
              >
                <motion.div
                  animate={{ borderRadius: BLOB_SHAPES }}
                  transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="w-full h-full p-[2px] bg-gradient-to-br from-slate-300/70 via-slate-200/50 to-slate-400/50 dark:from-white/45 dark:via-white/25 dark:to-white/10 shadow-[0_8px_28px_rgba(15,23,42,0.08)] dark:shadow-[0_0_24px_rgba(255,255,255,0.1)]"
                >
                  <motion.div
                    animate={{ borderRadius: BLOB_SHAPES }}
                    transition={{
                      duration: 11,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="w-full h-full overflow-hidden bg-[var(--bg-raised)]"
                  >
                    <img
                      src={resolveImageUrl(portraitImage, profile.avatarUrl || '')}
                      alt={profile.name}
                      referrerPolicy="no-referrer"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-[50%_20%] brightness-[1.02] contrast-[1.07] saturate-[1.05]"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Key Figures Row Below Hero Split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-hairline grid grid-cols-3 gap-6 sm:gap-8 max-w-3xl">
          <Reveal delay={0.05} y={10}>
            <div className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tabular-nums tracking-tight">
              <AnimatedCounter value={profile.yearsExperience} />
            </div>
            <div className="text-xs sm:text-sm text-ink-secondary mt-1">
              Years building
            </div>
          </Reveal>
          <Reveal delay={0.1} y={10}>
            <div className="text-2xl sm:text-3xl font-semibold text-accent font-mono tabular-nums tracking-tight">
              <AnimatedCounter value={profile.projectsCompleted} />
            </div>
            <div className="text-xs sm:text-sm text-ink-secondary mt-1">
              Projects shipped
            </div>
          </Reveal>
          <Reveal delay={0.15} y={10}>
            <div className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tabular-nums tracking-tight">
              <AnimatedCounter value="24h" />
            </div>
            <div className="text-xs sm:text-sm text-ink-secondary mt-1">
              Response window
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};


