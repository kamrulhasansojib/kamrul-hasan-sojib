import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Maximize2,
  Minimize2,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import { Certification } from '../types';
import { resolveImageUrl } from '../utils/imageUtils';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePreview, setActivePreview] = useState<Certification | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const categories = ['All', 'Professional', 'Academic'];

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === selectedCategory);

  const activePreviewIndex = activePreview
    ? filteredCerts.findIndex((c) => c.id === activePreview.id)
    : -1;

  useEffect(() => {
    setActiveCardIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedCategory]);

  useEffect(() => {
    setIsZoomed(false);
    setCopiedId(false);
  }, [activePreview?.id]);

  useEffect(() => {
    if (!activePreview) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          setActivePreview(null);
        }
      } else if (e.key === 'ArrowLeft' && filteredCerts.length > 1) {
        const idx = filteredCerts.findIndex((c) => c.id === activePreview.id);
        const prevIdx = idx > 0 ? idx - 1 : filteredCerts.length - 1;
        setActivePreview(filteredCerts[prevIdx]);
      } else if (e.key === 'ArrowRight' && filteredCerts.length > 1) {
        const idx = filteredCerts.findIndex((c) => c.id === activePreview.id);
        const nextIdx = idx < filteredCerts.length - 1 ? idx + 1 : 0;
        setActivePreview(filteredCerts[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePreview, isZoomed, filteredCerts]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollPosition = container.scrollLeft;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    const index = Math.round(scrollPosition / cardWidth);
    setActiveCardIndex(Math.min(Math.max(0, index), Math.max(0, filteredCerts.length - 1)));
  };

  const slideLeft = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  };

  const slideRight = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    container.scrollBy({ left: cardWidth, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    container.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveCardIndex(index);
  };

  const handlePrevPreview = () => {
    if (!activePreview || filteredCerts.length <= 1) return;
    const prevIdx =
      activePreviewIndex > 0 ? activePreviewIndex - 1 : filteredCerts.length - 1;
    setActivePreview(filteredCerts[prevIdx]);
  };

  const handleNextPreview = () => {
    if (!activePreview || filteredCerts.length <= 1) return;
    const nextIdx =
      activePreviewIndex < filteredCerts.length - 1 ? activePreviewIndex + 1 : 0;
    setActivePreview(filteredCerts[nextIdx]);
  };

  const handleCopyCredentialId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <section id="certifications" className="py-20 lg:py-24 surface-canvas border-b border-hairline">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Header + Filter & Controls */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              06 · Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Certifications and qualifications
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
              Coursework, technical programs, and competition records across software engineering and mathematics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-end">
            {/* Segmented Filter */}
            <div className="inline-flex items-center p-1 rounded-lg surface-raised">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'text-ink-primary'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="cert-filter-tab"
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-md surface-card shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Arrows */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={slideLeft}
                disabled={activeCardIndex === 0}
                className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                  activeCardIndex === 0
                    ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                    : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                }`}
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={slideRight}
                disabled={activeCardIndex >= filteredCerts.length - 1}
                className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                  activeCardIndex >= filteredCerts.length - 1
                    ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                    : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                }`}
                aria-label="Next certificate"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Certifications Slider Track */}
        <div>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 scroll-smooth"
          >
            {filteredCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: EASE_OUT_EXPO
                }}
                className="snap-start shrink-0 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] group surface-card rounded-xl overflow-hidden hover:-translate-y-1 hover:border-neutral-400 dark:hover:border-white/30 transition-[transform,border-color] duration-200 flex flex-col justify-between"
              >
                <div>
                  {cert.certificateImage && (
                    <div
                      onClick={() => setActivePreview(cert)}
                      className="relative h-48 w-full bg-[var(--bg-raised)] overflow-hidden cursor-pointer border-b border-hairline"
                    >
                      <img
                        src={resolveImageUrl(
                          cert.certificateImage,
                          'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop'
                        )}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}

                  <div className="p-6 space-y-2.5">
                    <p className="text-xs font-mono text-ink-primary font-medium">
                      {cert.issuer}
                    </p>
                    <h3 className="text-lg font-semibold text-ink-primary leading-snug">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-ink-muted font-mono tabular-nums pt-1">
                      <Calendar className="w-3.5 h-3.5 stroke-[1.5] shrink-0" />
                      <span>Issued {cert.issueDate}</span>
                      <span>·</span>
                      <span>{cert.category}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-hairline mt-auto">
                  <button
                    type="button"
                    onClick={() => setActivePreview(cert)}
                    className="btn-secondary w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98]"
                  >
                    <span>View certificate</span>
                    <Maximize2 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredCerts.length > 1 && (
            <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
              <div className="text-xs font-mono text-ink-muted tabular-nums">
                Certification <span className="text-ink-primary font-medium">{activeCardIndex + 1}</span> of{' '}
                <span className="text-ink-secondary">{filteredCerts.length}</span>
              </div>

              <div className="flex items-center gap-1.5">
                {filteredCerts.map((cert, index) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => scrollToIndex(index)}
                    className={`h-2 rounded-full transition-[width,background-color] duration-150 cursor-pointer ${
                      activeCardIndex === index
                        ? 'w-6 bg-neutral-900 dark:bg-white'
                        : 'w-2 bg-[var(--border-strong)] hover:bg-ink-muted'
                    }`}
                    aria-label={`Go to certification slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Unique Split-Pane Monochrome Credential Exhibition Modal */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 backdrop-blur-md"
            onClick={() => setActivePreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="relative max-w-5xl w-full surface-card rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-[var(--border-strong)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Archive Header Bar */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-hairline bg-[var(--bg-surface)] shrink-0">
                <div className="flex items-center gap-2.5 min-w-0 font-mono text-xs text-ink-muted tabular-nums">
                  <Award className="w-3.5 h-3.5 stroke-[1.6] text-ink-primary shrink-0" />
                  <span className="text-ink-primary font-medium truncate">
                    {activePreview.category} credential
                  </span>
                  {filteredCerts.length > 1 && activePreviewIndex >= 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">
                        {String(activePreviewIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredCerts.length).padStart(2, '0')}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {filteredCerts.length > 1 && (
                    <div className="flex items-center gap-1 mr-1">
                      <button
                        type="button"
                        onClick={handlePrevPreview}
                        aria-label="Previous certificate"
                        className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPreview}
                        aria-label="Next certificate"
                        className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    aria-label={isZoomed ? 'Exit full image view' : 'Expand certificate image'}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline bg-[var(--bg-raised)] text-xs font-mono text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isZoomed ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5 stroke-[1.5]" />
                        <span>Dossier view</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5 stroke-[1.5]" />
                        <span>Inspect image</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePreview(null)}
                    aria-label="Close certificate preview"
                    className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              </div>

              {/* Modal Content: Fullscreen Certificate Inspect Mode OR Split Exhibition Dossier */}
              {isZoomed ? (
                <div className="flex-1 bg-neutral-950 flex flex-col items-center justify-center p-4 sm:p-8 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePreview.id}
                      src={resolveImageUrl(
                        activePreview.certificateImage,
                        'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop'
                      )}
                      alt={activePreview.title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="max-w-full max-h-[68vh] object-contain rounded-lg border border-white/10 shadow-2xl"
                    />
                  </AnimatePresence>
                  <p className="mt-4 font-mono text-xs text-white/70 text-center">
                    {activePreview.title} · {activePreview.issuer} ({activePreview.issueDate})
                  </p>
                </div>
              ) : (
                <div className="overflow-y-auto flex-1">
                  <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                    {/* Left Pane: Framed Certificate Plaque */}
                    <div className="lg:col-span-7 p-5 sm:p-7 bg-[var(--bg-canvas)]/70 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between gap-4">
                      <div
                        onClick={() => setIsZoomed(true)}
                        className="group/plaque relative rounded-xl border border-hairline bg-neutral-950 p-3 sm:p-4 flex items-center justify-center min-h-[240px] sm:min-h-[340px] lg:flex-1 overflow-hidden cursor-zoom-in"
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activePreview.id}
                            src={resolveImageUrl(
                              activePreview.certificateImage,
                              'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop'
                            )}
                            alt={activePreview.title}
                            referrerPolicy="no-referrer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className="w-full max-h-[46vh] object-contain rounded-md transition-transform duration-300 group-hover/plaque:scale-[1.015]"
                          />
                        </AnimatePresence>

                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 text-white border border-white/20 text-[11px] font-mono opacity-0 group-hover/plaque:opacity-100 transition-opacity duration-150">
                          <Maximize2 className="w-3 h-3 stroke-[1.5]" />
                          <span>Zoom</span>
                        </span>
                      </div>

                      {/* Archival Plaque Footer Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-ink-muted pt-1">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 stroke-[1.5]" />
                          <span>Issued {activePreview.issueDate}</span>
                        </span>

                        {activePreview.credentialId && (
                          <button
                            type="button"
                            onClick={() => handleCopyCredentialId(activePreview.credentialId!)}
                            className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
                            title="Copy credential ID"
                          >
                            <span className="tabular-nums">
                              ID: {activePreview.credentialId}
                            </span>
                            {copiedId ? (
                              <Check className="w-3.5 h-3.5 stroke-[1.75] text-ink-primary" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right Pane: Verified Record & Competencies */}
                    <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6">
                      <div className="space-y-5">
                        {/* Issuer & Verification Status */}
                        <div className="pb-4 border-b border-hairline">
                          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-2">
                            {activePreview.verified && (
                              <>
                                <ShieldCheck className="w-3.5 h-3.5 stroke-[1.6] text-ink-primary shrink-0" />
                                <span className="text-ink-primary font-medium">Verified</span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <span className="truncate">{activePreview.issuer}</span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary tracking-tight leading-snug">
                            {activePreview.title}
                          </h3>
                        </div>

                        {/* Description */}
                        {activePreview.description && (
                          <div>
                            <h4 className="font-mono text-[11px] text-ink-muted mb-2">
                              Summary
                            </h4>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {activePreview.description}
                            </p>
                          </div>
                        )}

                        {/* Key Competencies / Skills Covered */}
                        {activePreview.skills && activePreview.skills.length > 0 && (
                          <div>
                            <h4 className="font-mono text-[11px] text-ink-muted mb-2.5">
                              Topics &amp; competencies
                            </h4>
                            <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-hairline">
                              {activePreview.skills.map((skill, sIdx) => (
                                <li
                                  key={skill}
                                  className="py-2 flex items-center gap-3 text-sm text-ink-primary"
                                >
                                  <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                                    {String(sIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{skill}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Bottom Action Bar */}
                      <div className="pt-4 border-t border-hairline flex items-center gap-2.5">
                        {activePreview.credentialUrl && activePreview.credentialUrl !== '#' ? (
                          <a
                            href={activePreview.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 flex-1 py-2.5 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                          >
                            <span>Verify credential</span>
                            <ExternalLink className="w-4 h-4 stroke-[1.5]" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setIsZoomed(true)}
                            className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 flex-1 py-2.5 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                          >
                            <Maximize2 className="w-4 h-4 stroke-[1.5]" />
                            <span>Inspect full certificate</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setActivePreview(null)}
                          className="btn-secondary px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
