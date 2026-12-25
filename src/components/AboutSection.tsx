import React from 'react';
import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';
import { EASE_OUT_EXPO, Reveal, AnimatedCounter } from './MotionPrimitives';

interface AboutSectionProps {
  portraitImage?: string;
  name?: string;
  yearsCoding?: string;
  projectsDone?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  portraitImage = '',
  name = 'Kamrul Hasan Sojib',
  yearsCoding = '2+',
  projectsDone = '4+'
}) => {
  return (
    <section id="about" className="py-20 lg:py-24 surface-canvas border-b border-hairline">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="group rounded-2xl surface-card p-2 max-w-md mx-auto lg:mx-0 hover:border-neutral-400 dark:hover:border-white/30 transition-colors duration-200">
              <div className="relative aspect-[30/37] w-full rounded-xl overflow-hidden bg-[var(--bg-raised)]">
                <img
                  src={portraitImage}
                  alt={name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT_EXPO }}
                  className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-xl bg-black/55 backdrop-blur-md border border-white/20 group-hover:border-white/35 px-3.5 py-3 shadow-lg transition-colors duration-200 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0">
                    <Code2 className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-[15px] font-semibold text-white leading-tight truncate">
                      Clean Code Advocate
                    </p>
                    <p className="text-xs sm:text-[13px] text-white/80 mt-0.5 leading-tight truncate">
                      Committed to Best Practices
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Reveal>

          {/* Engineering Background Copy */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
                01 · Engineering background
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
                Software foundations and frontend craft
              </h2>
            </div>

            <div className="space-y-4 text-ink-secondary text-base leading-relaxed font-normal max-w-2xl">
              <p>
                I am {name}, a Computer Science undergraduate at ULAB focused on building fast, accessible React web applications and maintainable TypeScript interfaces.
              </p>

              <p>
                Alongside frontend engineering, I work across the MERN stack (MongoDB, Express, React, Node.js) and integrate REST APIs so products ship without backend bottlenecks.
              </p>

              <p>
                Outside product builds, I practice competitive programming and data structures in C and C++, and research deep learning models for medical image analysis.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-hairline max-w-md">
              <div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-ink-primary">
                  <AnimatedCounter value={yearsCoding} />
                </div>
                <div className="text-sm text-ink-secondary mt-1">
                  Years coding
                </div>
              </div>

              <div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-ink-primary">
                  <AnimatedCounter value={projectsDone} />
                </div>
                <div className="text-sm text-ink-secondary mt-1">
                  Featured builds
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

