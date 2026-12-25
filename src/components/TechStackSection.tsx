import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, LayoutGrid, Database, Code2, BrainCircuit } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';

const FLOW_LINES_H = [
  { top: '18%', duration: 9, delay: 0 },
  { top: '52%', duration: 12, delay: 2.5 },
  { top: '82%', duration: 10.5, delay: 1.2 }
];

const FLOW_LINES_V = [
  { left: '22%', duration: 11, delay: 0.8 },
  { left: '54%', duration: 13.5, delay: 3 },
  { left: '78%', duration: 10, delay: 1.7 }
];

const SKILL_ICON_MAP: Record<string, { src: string; invertDark?: boolean }> = {
  C: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
  Cpp: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  Python: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  TensorFlow: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  React: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  JS: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  Tailwind: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  HTML: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  CSS: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  Node: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  Express: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
    invertDark: true
  },
  MongoDB: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  MySQL: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  Git: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  Figma: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
  Vercel: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg',
    invertDark: true
  },
  Postman: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
  VSCode: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  Docker: { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' }
};

const SkillLogo: React.FC<{ iconKey: string; name: string; sizeClass?: string }> = ({
  iconKey,
  name,
  sizeClass = 'w-4 h-4'
}) => {
  const iconData = SKILL_ICON_MAP[iconKey];
  if (!iconData) {
    return <BrainCircuit className={`${sizeClass} stroke-[1.75] text-accent`} />;
  }
  return (
    <img
      src={iconData.src}
      alt={name}
      loading="lazy"
      className={`${sizeClass} object-contain ${iconData.invertDark ? 'dark:invert' : ''}`}
    />
  );
};

export const TechStackSection: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const getCategoryIcon = (categoryName: string) => {
    const iconProps = 'w-4 h-4 stroke-[1.5] text-accent shrink-0';
    switch (categoryName) {
      case 'Languages':
        return <Terminal className={iconProps} />;
      case 'Frontend':
        return <LayoutGrid className={iconProps} />;
      case 'Backend & DB':
        return <Database className={iconProps} />;
      case 'Tools':
        return <Code2 className={iconProps} />;
      default:
        return <Terminal className={iconProps} />;
    }
  };

  const allSkillsFlat = skillCategories.flatMap((c) => c.skills);

  return (
    <section
      id="skills"
      className="relative py-20 lg:py-24 surface-canvas border-b border-hairline overflow-hidden"
    >
      {/* Animated Architectural Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Masked Hairline Grid */}
        <div
          className="absolute inset-0 opacity-50 dark:opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, #000 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, #000 35%, transparent 100%)'
          }}
        />

        {/* Slowly Drifting Ambient Orbs */}
        <motion.div
          animate={{
            x: [-40, 60, -20, -40],
            y: [-20, 40, -30, -20],
            scale: [1, 1.08, 0.96, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-[12%] w-[380px] h-[380px] rounded-full blur-3xl opacity-35 dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.22), transparent 70%)'
          }}
        />
        <motion.div
          animate={{
            x: [40, -50, 20, 40],
            y: [30, -35, 25, 30],
            scale: [1, 0.94, 1.06, 1]
          }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 right-[10%] w-[420px] h-[420px] rounded-full blur-3xl opacity-30 dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent 70%)'
          }}
        />

        {/* Horizontal Gliding Data-Flow Streaks */}
        {FLOW_LINES_H.map((line, i) => (
          <motion.div
            key={`h-${i}`}
            style={{ top: line.top }}
            initial={{ x: '-20%', opacity: 0 }}
            animate={{ x: ['-20%', '120%'], opacity: [0, 0.9, 0.9, 0] }}
            transition={{
              duration: line.duration,
              delay: line.delay,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute left-0 h-[1px] w-48 sm:w-64 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50"
          />
        ))}

        {/* Vertical Gliding Data-Flow Streaks */}
        {FLOW_LINES_V.map((line, i) => (
          <motion.div
            key={`v-${i}`}
            style={{ left: line.left }}
            initial={{ y: '-25%', opacity: 0 }}
            animate={{ y: ['-25%', '125%'], opacity: [0, 0.75, 0.75, 0] }}
            transition={{
              duration: line.duration,
              delay: line.delay,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute top-0 w-[1px] h-40 sm:h-52 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent opacity-45"
          />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              02 · Technical toolkit
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Languages, frameworks, and tooling
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
              Core technologies used across frontend engineering, API development, and machine learning coursework.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-ink-muted tabular-nums shrink-0">
            <span>{skillCategories.length} domains</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent">{allSkillsFlat.length} core tools</span>
          </div>
        </Reveal>

        {/* 4-Column Frosted Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((group, groupIdx) => {
            const isCardHovered = hoveredCard === group.category;

            return (
              <Reveal
                key={group.category}
                delay={groupIdx * 0.06}
                className="relative"
              >
                <div
                  onMouseEnter={() => setHoveredCard(group.category)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative h-full p-6 rounded-xl bg-[var(--bg-surface)]/85 backdrop-blur-md border border-hairline hover:border-neutral-400 dark:hover:border-white/30 hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-200 flex flex-col overflow-hidden shadow-xs"
                >
                  {/* Top Monochrome Hairline Highlight on Card Hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent transition-opacity duration-300 ${
                      isCardHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2.5 pb-4 mb-4 border-b border-hairline">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg surface-raised flex items-center justify-center">
                        {getCategoryIcon(group.category)}
                      </div>
                      <h3 className="text-base font-semibold text-ink-primary">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted tabular-nums">
                      0{group.skills.length}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group/skill rounded-lg px-2.5 py-2 -mx-2 hover:bg-[var(--bg-raised)]/85 transition-colors duration-150"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 text-sm">
                          <span className="w-7 h-7 rounded-md bg-[var(--bg-canvas)] border border-hairline group-hover/skill:border-neutral-400 dark:group-hover/skill:border-white/35 group-hover/skill:scale-105 flex items-center justify-center shrink-0 transition-[border-color,transform] duration-150">
                            <SkillLogo
                              iconKey={skill.icon}
                              name={skill.name}
                              sizeClass="w-4 h-4"
                            />
                          </span>
                          <span className="font-medium truncate text-ink-primary group-hover/skill:translate-x-0.5 transition-transform duration-150">
                            {skill.name}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Smooth Continuous Stack Ticker Strip with Icons */}
        <div
          aria-hidden="true"
          className="mt-10 pt-5 border-t border-hairline overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)'
          }}
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-3 whitespace-nowrap w-max text-xs font-mono text-ink-secondary"
          >
            {[...allSkillsFlat, ...allSkillsFlat].map((skill, idx) => (
              <span
                key={`${skill.name}-${idx}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)]/80 border border-hairline"
              >
                <SkillLogo iconKey={skill.icon} name={skill.name} sizeClass="w-3.5 h-3.5" />
                <span>{skill.name}</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Working Style Row (Hidden on mobile, clean hairline strip on md+) */}
        <Reveal
          delay={0.15}
          className="mt-5 pt-5 border-t border-hairline hidden md:flex items-center justify-between gap-6"
        >
          <div>
            <p className="text-sm font-medium text-ink-primary">
              Collaboration and delivery habits
            </p>
            <p className="text-xs text-ink-muted mt-0.5">
              Supporting practices across team and solo projects
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-ink-secondary font-mono">
            <span>Teamwork &amp; leadership</span>
            <span className="text-ink-muted" aria-hidden="true">·</span>
            <span>Algorithmic problem solving</span>
            <span className="text-ink-muted" aria-hidden="true">·</span>
            <span>Time management</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};



