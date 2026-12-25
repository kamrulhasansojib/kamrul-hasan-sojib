import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  X,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { HighlightItem } from '../types';
import { resolveImageUrl } from '../utils/imageUtils';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface HighlightsSectionProps {
  highlights: HighlightItem[];
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ highlights }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightItem | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    if (isHovered || selectedHighlight || highlights.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % highlights.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered, selectedHighlight, highlights.length]);

  const handleNext = () => {
    if (highlights.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % highlights.length);
  };

  const handlePrev = () => {
    if (highlights.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + highlights.length) % highlights.length);
  };

  const modalIndex = selectedHighlight
    ? highlights.findIndex((h) => h.id === selectedHighlight.id)
    : -1;

  const handlePrevModal = () => {
    if (!selectedHighlight || highlights.length <= 1) return;
    const prevIdx = modalIndex > 0 ? modalIndex - 1 : highlights.length - 1;
    setSelectedHighlight(highlights[prevIdx]);
    setCurrentIndex(prevIdx);
  };

  const handleNextModal = () => {
    if (!selectedHighlight || highlights.length <= 1) return;
    const nextIdx = modalIndex < highlights.length - 1 ? modalIndex + 1 : 0;
    setSelectedHighlight(highlights[nextIdx]);
    setCurrentIndex(nextIdx);
  };

  useEffect(() => {
    if (!selectedHighlight) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedHighlight(null);
      } else if (e.key === 'ArrowLeft' && highlights.length > 1) {
        const idx = highlights.findIndex((h) => h.id === selectedHighlight.id);
        const prevIdx = idx > 0 ? idx - 1 : highlights.length - 1;
        setSelectedHighlight(highlights[prevIdx]);
        setCurrentIndex(prevIdx);
      } else if (e.key === 'ArrowRight' && highlights.length > 1) {
        const idx = highlights.findIndex((h) => h.id === selectedHighlight.id);
        const nextIdx = idx < highlights.length - 1 ? idx + 1 : 0;
        setSelectedHighlight(highlights[nextIdx]);
        setCurrentIndex(nextIdx);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedHighlight, highlights]);

  const activeItem = highlights[currentIndex] || highlights[0];

  return (
    <section className="relative py-20 lg:py-24 surface-canvas border-b border-hairline overflow-hidden">
      {/* Subtle Monochrome Architectural Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 45%, #000 20%, transparent 100%)'
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 space-y-8">
        {/* Section Header + Playback Controls */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              07 · Community &amp; milestones
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Academic presentations and campus events
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
              University programming contests, course project defenses, and volunteer organizing moments.
            </p>
          </div>

          {highlights.length > 1 && (
            <div className="flex items-center gap-2 shrink-0 self-start md:self-end">
              <span className="font-mono text-xs text-ink-muted tabular-nums mr-1.5">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(highlights.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={handlePrev}
                className="w-9 h-9 rounded-lg surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                aria-label="Previous highlight"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="w-9 h-9 rounded-lg surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                aria-label="Next highlight"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          )}
        </Reveal>

        {/* Main Featured Highlight Card */}
        {highlights.length > 0 && activeItem && (
          <Reveal className="group relative rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline hover:border-neutral-400 dark:hover:border-white/30 transition-colors duration-200 overflow-hidden shadow-xs">
            {/* Top Monochrome Hover Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Image Column */}
              <div
                className="lg:col-span-7 relative h-72 sm:h-80 lg:h-[420px] overflow-hidden cursor-pointer bg-neutral-950 border-b lg:border-b-0 lg:border-r border-hairline"
                onClick={() => setSelectedHighlight(activeItem)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={resolveImageUrl(
                      activeItem.image,
                      'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop'
                    )}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="font-mono text-[11px] text-white/85 tabular-nums">
                    {String(currentIndex + 1).padStart(2, '0')} · {activeItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span>Open story</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" />
                  </span>
                </div>
              </div>

              {/* Editorial Summary Column */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted tabular-nums">
                      <span className="flex items-center gap-1.5 text-ink-primary font-medium">
                        <Calendar className="w-3.5 h-3.5 stroke-[1.5]" />
                        <span>{activeItem.date}</span>
                      </span>
                      {activeItem.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>{activeItem.location}</span>
                          </span>
                        </>
                      )}
                    </div>

                    <h3
                      onClick={() => setSelectedHighlight(activeItem)}
                      className="text-xl sm:text-2xl font-semibold text-ink-primary hover:opacity-80 transition-opacity duration-150 cursor-pointer leading-snug"
                    >
                      {activeItem.title}
                    </h3>

                    <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                      {activeItem.shortDescription}
                    </p>

                    {activeItem.keyTakeaways && activeItem.keyTakeaways.length > 0 && (
                      <div className="pt-3 border-t border-hairline space-y-2">
                        <span className="font-mono text-[11px] text-ink-muted block">
                          Highlights
                        </span>
                        {activeItem.keyTakeaways.slice(0, 2).map((item, tIdx) => (
                          <div
                            key={tIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary"
                          >
                            <span className="font-mono text-[11px] text-ink-muted tabular-nums mt-0.5 shrink-0">
                              {String(tIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeItem.tags && activeItem.tags.length > 0 && (
                      <p className="text-xs font-mono text-ink-muted pt-1">
                        {activeItem.tags.join(' · ')}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Primary Monochrome Action */}
                <div className="pt-6 mt-6 border-t border-hairline flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedHighlight(activeItem)}
                    className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 cursor-pointer active:scale-[0.98] transition-colors whitespace-nowrap"
                  >
                    <span>Read full story</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                  </button>

                  <span className="font-mono text-xs text-ink-muted">
                    {activeItem.category}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Interactive 4-Column Milestone Selector Strip */}
        {highlights.length > 1 && (
          <Reveal delay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {highlights.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`group/thumb text-left p-3 rounded-xl border transition-[border-color,background-color,transform] duration-150 flex items-center gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-surface)] border-neutral-900 dark:border-white shadow-xs'
                      : 'bg-[var(--bg-surface)]/60 border-hairline hover:bg-[var(--bg-surface)] hover:border-neutral-400 dark:hover:border-white/30'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-950 border border-hairline shrink-0">
                    <img
                      src={resolveImageUrl(
                        item.image,
                        'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=400&auto=format&fit=crop'
                      )}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isActive ? 'scale-105' : 'opacity-75 group-hover/thumb:opacity-100'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] text-ink-muted tabular-nums truncate">
                      {String(idx + 1).padStart(2, '0')} · {item.date}
                    </p>
                    <p
                      className={`text-xs sm:text-sm font-medium truncate mt-0.5 transition-colors ${
                        isActive
                          ? 'text-ink-primary'
                          : 'text-ink-secondary group-hover/thumb:text-ink-primary'
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </Reveal>
        )}
      </div>

      {/* Monochrome Split-Pane Milestone Story Modal */}
      <AnimatePresence>
        {selectedHighlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedHighlight(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-5xl surface-card rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-[var(--border-strong)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="px-5 sm:px-7 py-3.5 border-b border-hairline flex items-center justify-between gap-4 bg-[var(--bg-surface)] shrink-0">
                <span className="text-xs font-mono text-ink-muted tabular-nums truncate">
                  <span className="text-ink-primary font-medium">
                    {selectedHighlight.category}
                  </span>{' '}
                  · {selectedHighlight.date}
                  {highlights.length > 1 && modalIndex >= 0 && (
                    <> · {String(modalIndex + 1).padStart(2, '0')} / {String(highlights.length).padStart(2, '0')}</>
                  )}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  {highlights.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevModal}
                        aria-label="Previous milestone"
                        className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextModal}
                        aria-label="Next milestone"
                        className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedHighlight(null)}
                    aria-label="Close highlight story"
                    className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              </div>

              {/* Split-Pane Story Body */}
              <div className="overflow-y-auto flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                  {/* Left Photo Frame */}
                  <div className="lg:col-span-6 p-5 sm:p-7 bg-[var(--bg-canvas)]/70 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between gap-4">
                    <div className="rounded-xl overflow-hidden border border-hairline bg-neutral-950 aspect-[4/3] flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={selectedHighlight.id}
                          src={resolveImageUrl(
                            selectedHighlight.image,
                            'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop'
                          )}
                          alt={selectedHighlight.title}
                          referrerPolicy="no-referrer"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                          className="w-full h-full object-cover"
                        />
                      </AnimatePresence>
                    </div>

                    <div className="space-y-2 pt-1">
                      {selectedHighlight.location && (
                        <p className="flex items-center gap-1.5 text-xs font-mono text-ink-secondary">
                          <MapPin className="w-3.5 h-3.5 stroke-[1.5] text-ink-primary shrink-0" />
                          <span>{selectedHighlight.location}</span>
                        </p>
                      )}
                      {selectedHighlight.tags && selectedHighlight.tags.length > 0 && (
                        <p className="text-xs font-mono text-ink-muted">
                          {selectedHighlight.tags.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Story & Key Takeaways */}
                  <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="pb-4 border-b border-hairline">
                        <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary tracking-tight leading-snug">
                          {selectedHighlight.title}
                        </h3>
                      </div>

                      <div>
                        <h4 className="font-mono text-[11px] text-ink-muted mb-2">
                          Story
                        </h4>
                        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed whitespace-pre-line">
                          {selectedHighlight.fullDescription}
                        </p>
                      </div>

                      {selectedHighlight.keyTakeaways &&
                        selectedHighlight.keyTakeaways.length > 0 && (
                          <div>
                            <h4 className="font-mono text-[11px] text-ink-muted mb-2.5 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.5] text-ink-primary" />
                              <span>Key takeaways</span>
                            </h4>
                            <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-hairline">
                              {selectedHighlight.keyTakeaways.map((item, kIdx) => (
                                <li
                                  key={kIdx}
                                  className="py-2.5 flex items-start gap-3 text-sm text-ink-primary"
                                >
                                  <span className="font-mono text-[11px] text-ink-muted tabular-nums mt-0.5 shrink-0">
                                    {String(kIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => setSelectedHighlight(null)}
                        className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
