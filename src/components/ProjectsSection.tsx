import React, { useState, useRef, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Link } from '../lib/router';
import { Project } from '../types';
import { resolveImageUrl } from '../utils/imageUtils';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const filterTabs = ['All', 'Full Stack', 'Frontend', 'AI & ML'] as const;
type ProjectFilter = (typeof filterTabs)[number];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All');
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => {
      const cat = project.category.toLowerCase();
      if (selectedCategory === 'Full Stack') {
        return cat.includes('full stack') || cat.includes('fullstack');
      }
      if (selectedCategory === 'Frontend') {
        return cat.includes('frontend');
      }
      if (selectedCategory === 'AI & ML') {
        return cat.includes('ai') || cat.includes('machine learning');
      }
      return true;
    });
  }, [projects, selectedCategory]);

  useEffect(() => {
    setActiveProjectIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedCategory]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollPosition = container.scrollLeft;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    const index = Math.round(scrollPosition / cardWidth);
    setActiveProjectIndex(
      Math.min(Math.max(0, index), Math.max(0, filteredProjects.length - 1))
    );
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
    setActiveProjectIndex(index);
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-24 surface-canvas border-b border-hairline overflow-hidden"
    >
      {/* Subtle Monochrome Architectural Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-40 dark:opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 25%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 45%, #000 25%, transparent 100%)'
          }}
        />
        <div className="absolute -bottom-32 left-[14%] w-[420px] h-[420px] rounded-full blur-3xl bg-neutral-900/[0.03] dark:bg-white/[0.035]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header + Filter Tabs + Desktop Slider Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              04 · Selected work ({projects.length})
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Featured projects
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
              Full-stack web applications, React interfaces, and applied machine learning tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
            {/* Monochrome Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter featured projects"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-raised)] border border-hairline overflow-x-auto max-w-full scrollbar-none"
            >
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Slider Navigation Arrows (Hidden on mobile & tablet) */}
            {filteredProjects.length > 1 && (
              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={slideLeft}
                  disabled={activeProjectIndex === 0}
                  className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                    activeProjectIndex === 0
                      ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                      : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                  }`}
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>

                <button
                  type="button"
                  onClick={slideRight}
                  disabled={activeProjectIndex >= filteredProjects.length - 1}
                  className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                    activeProjectIndex >= filteredProjects.length - 1
                      ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                      : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                  }`}
                  aria-label="Next project"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Projects Slider Track */}
        <div>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 scroll-smooth"
          >
            {filteredProjects.map((project, idx) => (
              <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: EASE_OUT_EXPO
                  }}
                  onClick={() => onSelectProject(project)}
                  className="group relative snap-start shrink-0 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline rounded-xl overflow-hidden hover:-translate-y-1 hover:border-neutral-400 dark:hover:border-white/30 transition-[transform,border-color,box-shadow] duration-200 cursor-pointer flex flex-col justify-between min-h-[450px] shadow-xs"
                >
                  {/* Top Monochrome Hairline Highlight on Card Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  {/* Project Image Frame */}
                  <div className="relative h-52 overflow-hidden bg-[var(--bg-raised)] border-b border-hairline">
                    <img
                      src={resolveImageUrl(
                        project.image,
                        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
                      )}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                    {/* Clean Editorial Bottom Overlay inside Frame */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="font-mono text-[11px] text-white/85 tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                        <span>Case study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" />
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      {/* Quiet Unboxed Monospace Role & Stack */}
                      <p className="text-xs font-mono text-ink-muted mb-2.5 truncate">
                        {project.tags.slice(0, 4).join(' · ')}
                      </p>

                      <h3 className="text-xl font-semibold text-ink-primary transition-colors duration-150 mb-2.5 leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-ink-secondary text-sm leading-relaxed line-clamp-3 mb-5">
                        {project.description}
                      </p>
                    </div>

                    {/* Monochrome Card Footer Actions */}
                    <div className="flex items-center gap-2 pt-4 border-t border-hairline mt-auto">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 flex-1 py-2 px-4 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] transition-colors whitespace-nowrap"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="w-4 h-4 stroke-[1.5] shrink-0" />
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="btn-secondary w-9 h-9 rounded-lg shrink-0 flex items-center justify-center cursor-pointer"
                        title="View project details"
                        aria-label="View project details"
                      >
                        <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-secondary w-9 h-9 rounded-lg shrink-0 flex items-center justify-center"
                        title="Source code"
                        aria-label="Source code"
                      >
                        <Github className="w-4 h-4 stroke-[1.5]" />
                      </a>
                    </div>
                  </div>
                </motion.article>
            ))}
          </div>

          {/* Bottom Controls Bar (Single row on mobile & desktop) */}
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-hairline pt-5">
            <div>
              <Link
                to="/projects"
                className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer active:scale-[0.98] transition-colors whitespace-nowrap"
              >
                <span className="sm:hidden">View all</span>
                <span className="hidden sm:inline">View all projects</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] shrink-0" />
              </Link>
            </div>

            {filteredProjects.length > 1 && (
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="hidden sm:block text-xs font-mono text-ink-muted tabular-nums">
                  Project{' '}
                  <span className="text-ink-primary font-medium">{activeProjectIndex + 1}</span> of{' '}
                  <span className="text-ink-secondary">{filteredProjects.length}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {filteredProjects.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToIndex(index)}
                      className={`h-2 rounded-full transition-[width,background-color] duration-150 cursor-pointer ${
                        activeProjectIndex === index
                          ? 'w-6 bg-neutral-900 dark:bg-white'
                          : 'w-2 bg-[var(--border-strong)] hover:bg-ink-muted'
                      }`}
                      aria-label={`Go to project slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
