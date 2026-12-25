import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, Building2, BookOpen } from 'lucide-react';
import { experienceItems, educationItems } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface ExpandableDescriptionProps {
  description: string;
}

const ExpandableDescription: React.FC<ExpandableDescriptionProps> = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="pt-1">
      <p
        className={`text-ink-secondary text-sm sm:text-base leading-relaxed ${
          !isExpanded ? 'line-clamp-3 sm:line-clamp-none' : ''
        }`}
      >
        {description}
      </p>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="sm:hidden mt-1.5 text-xs font-medium text-ink-primary hover:underline cursor-pointer"
      >
        {isExpanded ? 'Read less' : 'Read more'}
      </button>
    </div>
  );
};

export const ExperienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  const workExperience = experienceItems.filter((item) => item.type !== 'Education');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#education') {
        setActiveTab('education');
      } else if (hash === '#experience') {
        setActiveTab('experience');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <section
      id="experience"
      className="relative py-20 lg:py-24 surface-canvas border-b border-hairline overflow-hidden"
    >
      {/* Anchor for Education link in navbar */}
      <div id="education" className="absolute -top-20" />

      {/* Subtle Monochrome Architectural Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)'
          }}
        />
        <div className="absolute -top-24 right-[15%] w-[380px] h-[380px] rounded-full blur-3xl bg-neutral-900/[0.03] dark:bg-white/[0.03]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Header + Segmented Control */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              05 · Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Experience and education
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
              {activeTab === 'experience'
                ? 'Research work, independent product builds, and full-stack software development.'
                : 'Undergraduate Computer Science coursework and academic foundations.'}
            </p>
          </div>

          {/* Monochrome Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Switch between experience and education"
            className="inline-flex items-center p-1 rounded-lg bg-[var(--bg-raised)] border border-hairline self-start md:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                activeTab === 'experience'
                  ? 'text-white dark:text-neutral-950'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {activeTab === 'experience' && (
                <motion.span
                  layoutId="exp-active-tab"
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 rounded-md bg-neutral-900 dark:bg-white shadow-xs"
                />
              )}
              <Briefcase className="relative z-10 w-4 h-4 stroke-[1.5]" />
              <span className="relative z-10">Experience</span>
              <span
                className={`relative z-10 font-mono text-[11px] tabular-nums ${
                  activeTab === 'experience'
                    ? 'text-white/75 dark:text-neutral-950/70'
                    : 'text-ink-muted'
                }`}
              >
                0{workExperience.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                activeTab === 'education'
                  ? 'text-white dark:text-neutral-950'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {activeTab === 'education' && (
                <motion.span
                  layoutId="exp-active-tab"
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 rounded-md bg-neutral-900 dark:bg-white shadow-xs"
                />
              )}
              <GraduationCap className="relative z-10 w-4 h-4 stroke-[1.5]" />
              <span className="relative z-10">Education</span>
              <span
                className={`relative z-10 font-mono text-[11px] tabular-nums ${
                  activeTab === 'education'
                    ? 'text-white/75 dark:text-neutral-950/70'
                    : 'text-ink-muted'
                }`}
              >
                0{educationItems.length}
              </span>
            </button>
          </div>
        </Reveal>

        {/* Animated Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'experience' ? (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="space-y-6"
            >
              {/* Monochrome Summary Strip */}
              <div className="rounded-xl bg-[var(--bg-surface)]/95 border border-hairline grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Current focus
                  </span>
                  <p className="text-sm font-medium text-ink-primary">
                    Medical AI Research &amp; Web Engineering
                  </p>
                </div>
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Primary workspace
                  </span>
                  <p className="text-sm font-medium text-ink-primary">
                    ULAB Capstone · Self-Directed Builds
                  </p>
                </div>
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Delivery scope
                  </span>
                  <p className="text-sm font-medium text-ink-primary">
                    React UI · REST APIs · Deep Learning
                  </p>
                </div>
              </div>

              {/* Timeline Entries */}
              <div className="relative space-y-6 md:pl-12">
                {/* Vertical Spine */}
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-4 top-6 bottom-6 w-[1px] bg-[var(--border-hairline)]"
                />

                {workExperience.map((item, idx) => (
                  <div key={item.id} className="relative group">
                    {/* Monochrome Timeline Node */}
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute -left-12 top-7 w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 items-center justify-center font-mono text-xs font-medium text-ink-primary tabular-nums transition-colors duration-200 z-10"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    <div className="relative p-6 sm:p-8 rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline hover:border-neutral-400 dark:hover:border-white/30 transition-[border-color,transform] duration-200 space-y-5 overflow-hidden shadow-xs">
                      {/* Top Hover Hairline */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-hairline">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-1.5">
                            <span className="md:hidden tabular-nums">
                              {String(idx + 1).padStart(2, '0')} ·
                            </span>
                            <Building2 className="w-3.5 h-3.5 stroke-[1.5] text-ink-primary shrink-0" />
                            <span className="text-ink-primary font-medium">
                              {item.company}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-ink-primary tracking-tight">
                            {item.role}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 text-xs sm:text-sm text-ink-secondary font-mono tabular-nums shrink-0 md:pt-1">
                          <Calendar className="w-4 h-4 stroke-[1.5] text-ink-muted" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <ExpandableDescription description={item.description} />

                      <div className="pt-2">
                        <h4 className="text-xs font-mono text-ink-muted mb-3">
                          Key contributions
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-ink-secondary">
                          {item.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2.5">
                              <span
                                className="text-ink-muted font-mono text-xs tabular-nums mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                {String(aIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="leading-relaxed text-ink-primary/90">
                                {ach}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted">
                        <span className="text-ink-primary font-medium">Stack:</span>
                        <span>{item.skillsUsed.join(' · ')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="space-y-6"
            >
              {/* Monochrome Academic Summary Strip */}
              <div className="rounded-xl bg-[var(--bg-surface)]/95 border border-hairline grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Current degree
                  </span>
                  <p className="text-sm font-medium text-ink-primary">
                    B.Sc in CSE · ULAB
                  </p>
                </div>
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Academic standing
                  </span>
                  <p className="text-sm font-medium text-ink-primary tabular-nums">
                    CGPA 3.3 / 4.00 · Dean&apos;s Honor List
                  </p>
                </div>
                <div className="px-5 py-4">
                  <span className="font-mono text-[11px] text-ink-muted block mb-1">
                    Core track
                  </span>
                  <p className="text-sm font-medium text-ink-primary">
                    Software Engineering &amp; Algorithms
                  </p>
                </div>
              </div>

              {/* Timeline Entries */}
              <div className="relative space-y-6 md:pl-12">
                {/* Vertical Spine */}
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-4 top-6 bottom-6 w-[1px] bg-[var(--border-hairline)]"
                />

                {educationItems.map((item, idx) => (
                  <div key={item.id} className="relative group">
                    {/* Monochrome Timeline Node */}
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute -left-12 top-7 w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 items-center justify-center font-mono text-xs font-medium text-ink-primary tabular-nums transition-colors duration-200 z-10"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    <div className="relative p-6 sm:p-8 rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline hover:border-neutral-400 dark:hover:border-white/30 transition-[border-color,transform] duration-200 space-y-5 overflow-hidden shadow-xs">
                      {/* Top Hover Hairline */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-hairline">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-1.5">
                            <span className="md:hidden tabular-nums">
                              {String(idx + 1).padStart(2, '0')} ·
                            </span>
                            <BookOpen className="w-3.5 h-3.5 stroke-[1.5] text-ink-primary shrink-0" />
                            <span className="text-ink-primary font-medium">
                              {item.institution}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-ink-primary tracking-tight">
                            {item.degree}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono tabular-nums shrink-0 md:pt-1">
                          <span className="flex items-center gap-1.5 text-ink-secondary">
                            <Calendar className="w-4 h-4 stroke-[1.5] text-ink-muted" />
                            <span>{item.period}</span>
                          </span>
                          <span className="text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-ink-primary font-medium">{item.grade}</span>
                        </div>
                      </div>

                      <ExpandableDescription description={item.description} />

                      <div className="pt-2">
                        <h4 className="text-xs font-mono text-ink-muted mb-3">
                          Academic highlights
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-ink-secondary">
                          {item.highlights.map((hl, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2.5">
                              <span
                                className="text-ink-muted font-mono text-xs tabular-nums mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                {String(hIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="leading-relaxed text-ink-primary/90">
                                {hl}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.skills && item.skills.length > 0 && (
                        <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted">
                          <span className="text-ink-primary font-medium">Coursework:</span>
                          <span>{item.skills.join(' · ')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
