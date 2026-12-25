import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Code2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Briefcase
} from 'lucide-react';
import { Project } from '../types';
import { resolveImageUrl } from '../utils/imageUtils';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type ModalTab = 'brief' | 'story';

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<ModalTab>('brief');
  const [isGalleryExpanded, setIsGalleryExpanded] = useState<boolean>(false);

  const screenshots: string[] = project
    ? project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [project.image]
    : [];

  useEffect(() => {
    setActiveImageIndex(0);
    setActiveTab('brief');
    setIsGalleryExpanded(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isGalleryExpanded) {
          setIsGalleryExpanded(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : screenshots.length - 1));
      } else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        setActiveImageIndex((prev) => (prev < screenshots.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, isGalleryExpanded, screenshots.length]);

  const keyFeatures: string[] = project
    ? project.keyFeatures && project.keyFeatures.length > 0
      ? project.keyFeatures
      : project.highlights && project.highlights.length > 0
      ? project.highlights
      : [
          'Responsive UI optimized across mobile and desktop viewports',
          'Predictable state management and data synchronization',
          'Modular component architecture with TypeScript interfaces'
        ]
    : [];

  const problemStatement: string = project
    ? project.problem ||
      'Users frequently run into fragmented workflows, slow feedback cycles, and unclear state visibility.'
    : '';

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : screenshots.length - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev < screenshots.length - 1 ? prev + 1 : 0));
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="relative w-full max-w-5xl surface-card rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col border border-[var(--border-strong)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Monochrome Studio Header Bar */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-hairline bg-[var(--bg-surface)] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0 font-mono text-xs text-ink-muted">
                <span className="text-ink-primary font-medium truncate">
                  {project.category}
                </span>
                {project.role && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="hidden sm:inline truncate">{project.role}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline text-xs font-medium text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] transition-colors whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Source</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <span>Live preview</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-lg border border-hairline bg-[var(--bg-raised)] text-ink-secondary hover:text-ink-primary hover:border-[var(--border-strong)] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* Body: Expanded Gallery Mode OR Split Dossier Layout */}
            {isGalleryExpanded ? (
              <div className="flex-1 flex flex-col bg-neutral-950 text-white overflow-hidden">
                <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] flex items-center justify-center p-4 sm:p-8">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImageIndex}
                      src={resolveImageUrl(
                        screenshots[activeImageIndex],
                        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
                      )}
                      alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="max-w-full max-h-[60vh] object-contain rounded-lg"
                    />
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => setIsGalleryExpanded(false)}
                    aria-label="Exit expanded gallery"
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/80 hover:bg-black text-white border border-white/20 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    <Minimize2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Split view</span>
                  </button>

                  {screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        aria-label="Previous screenshot"
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/80 hover:bg-black text-white border border-white/20 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextImage}
                        aria-label="Next screenshot"
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/80 hover:bg-black text-white border border-white/20 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </>
                  )}
                </div>

                {screenshots.length > 1 && (
                  <div className="px-6 py-3.5 border-t border-white/10 flex items-center justify-between gap-4 bg-black/60">
                    <div className="flex items-center gap-2.5 overflow-x-auto">
                      {screenshots.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className={`w-16 h-11 rounded-md overflow-hidden border transition-opacity shrink-0 cursor-pointer ${
                            activeImageIndex === idx
                              ? 'border-white opacity-100'
                              : 'border-white/20 opacity-50 hover:opacity-85'
                          }`}
                        >
                          <img
                            src={resolveImageUrl(
                              imgUrl,
                              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
                            )}
                            alt={`Thumbnail ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-white/70 tabular-nums shrink-0">
                      {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                      {String(screenshots.length).padStart(2, '0')}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-y-auto flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                  {/* Left Pane: Interactive Screenshot Stage + Spec Sheet */}
                  <div className="lg:col-span-5 p-5 sm:p-7 bg-[var(--bg-canvas)]/60 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      {/* Main Visual Stage */}
                      <div className="group/stage relative rounded-xl overflow-hidden border border-hairline bg-neutral-950 aspect-[16/10] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activeImageIndex}
                            src={resolveImageUrl(
                              screenshots[activeImageIndex] || project.image,
                              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
                            )}
                            alt={`${project.title} preview ${activeImageIndex + 1}`}
                            referrerPolicy="no-referrer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className="w-full h-full object-cover"
                          />
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

                        {/* Bottom Bar Inside Stage */}
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-white/85 tabular-nums">
                            {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                            {String(screenshots.length).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsGalleryExpanded(true)}
                            aria-label="Expand screenshots"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 hover:bg-black text-white border border-white/20 text-[11px] font-mono transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3 h-3 stroke-[1.5]" />
                            <span>Expand</span>
                          </button>
                        </div>

                        {screenshots.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={handlePrevImage}
                              aria-label="Previous screenshot"
                              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-black/75 hover:bg-black text-white border border-white/20 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover/stage:opacity-100 transition-opacity cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextImage}
                              aria-label="Next screenshot"
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-black/75 hover:bg-black text-white border border-white/20 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover/stage:opacity-100 transition-opacity cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Thumbnails Strip */}
                      {screenshots.length > 1 && (
                        <div className="grid grid-cols-3 gap-2.5">
                          {screenshots.map((imgUrl, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveImageIndex(idx)}
                              className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer bg-[var(--bg-raised)] ${
                                activeImageIndex === idx
                                  ? 'border-neutral-900 dark:border-white opacity-100 ring-1 ring-neutral-900/20 dark:ring-white/25'
                                  : 'border-hairline opacity-60 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={resolveImageUrl(
                                  imgUrl,
                                  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
                                )}
                                alt={`Thumbnail ${idx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Spec Sheet: Role & Tech Stack */}
                      <div className="rounded-xl border border-hairline bg-[var(--bg-surface)] p-4 space-y-3.5">
                        {project.role && (
                          <div className="pb-3 border-b border-hairline">
                            <span className="font-mono text-[11px] text-ink-muted flex items-center gap-1.5 mb-1">
                              <Briefcase className="w-3.5 h-3.5 stroke-[1.5]" />
                              <span>Role &amp; ownership</span>
                            </span>
                            <p className="text-sm font-medium text-ink-primary">
                              {project.role}
                            </p>
                          </div>
                        )}

                        <div>
                          <span className="font-mono text-[11px] text-ink-muted flex items-center gap-1.5 mb-1.5">
                            <Code2 className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>Stack</span>
                          </span>
                          <p className="text-xs font-mono text-ink-primary leading-relaxed">
                            {project.tags.join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Desktop/Mobile Primary Links */}
                    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-2.5 pt-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 w-full flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] transition-colors whitespace-nowrap"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="w-4 h-4 stroke-[1.5]" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary w-full sm:w-auto lg:w-full xl:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap"
                      >
                        <Github className="w-4 h-4 stroke-[1.5]" />
                        <span>Source code</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Pane: Editorial Case Study Dossier */}
                  <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col">
                    <div className="pb-5 border-b border-hairline">
                      <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight leading-tight">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Case Study Switcher Tabs */}
                    <div className="pt-4 pb-5">
                      <div
                        role="tablist"
                        aria-label="Project case study views"
                        className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-raised)] border border-hairline"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'brief'}
                          onClick={() => setActiveTab('brief')}
                          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            activeTab === 'brief'
                              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                              : 'text-ink-secondary hover:text-ink-primary'
                          }`}
                        >
                          Problem &amp; key features
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'story'}
                          onClick={() => setActiveTab('story')}
                          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            activeTab === 'story'
                              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                              : 'text-ink-secondary hover:text-ink-primary'
                          }`}
                        >
                          Full project overview
                        </button>
                      </div>
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                      {activeTab === 'brief' ? (
                        <motion.div
                          key="brief"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="space-y-6"
                        >
                          {/* Problem Statement */}
                          <div className="rounded-xl p-5 surface-raised">
                            <div className="flex items-center gap-2 mb-2 text-ink-primary font-medium text-xs font-mono">
                              <AlertCircle className="w-4 h-4 stroke-[1.5] text-ink-primary shrink-0" />
                              <span>Problem statement</span>
                            </div>
                            <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                              {problemStatement}
                            </p>
                          </div>

                          {/* Key Features */}
                          <div>
                            <h4 className="text-xs font-mono text-ink-muted mb-3 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 stroke-[1.5]" />
                              <span>Key features &amp; execution</span>
                            </h4>
                            <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-hairline">
                              {keyFeatures.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="py-3.5 flex items-start gap-3.5 text-sm sm:text-base text-ink-primary"
                                >
                                  <span className="text-xs font-mono text-ink-muted tabular-nums mt-1 shrink-0">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="story"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="space-y-6"
                        >
                          <div className="space-y-3.5">
                            {project.longDescription.split('\n\n').map((paragraph, idx) => (
                              <p
                                key={idx}
                                className="text-ink-secondary leading-relaxed text-sm sm:text-base"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {project.highlights && project.highlights.length > 0 && (
                            <div className="pt-4 border-t border-hairline">
                              <h4 className="text-xs font-mono text-ink-muted mb-3">
                                Highlights
                              </h4>
                              <ul className="space-y-2">
                                {project.highlights.map((item, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                                  >
                                    <span className="font-mono text-xs text-ink-muted mt-0.5 shrink-0">
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
