import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Search,
  ExternalLink,
  Github,
  ArrowUpRight,
  Mail,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Link, useNavigate } from '../lib/router';
import { Project } from '../types';
import { resolveImageUrl } from '../utils/imageUtils';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';

interface ProjectsPageProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenContact?: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  onSelectProject,
  onOpenContact
}) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const categories = useMemo(() => {
    return ['All', 'Full Stack', 'Frontend', 'AI & ML'];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Full Stack' &&
          (project.category.toLowerCase().includes('full stack') ||
            project.category.toLowerCase().includes('fullstack'))) ||
        (selectedCategory === 'Frontend' &&
          project.category.toLowerCase().includes('frontend')) ||
        (selectedCategory === 'AI & ML' &&
          (project.category.toLowerCase().includes('ai') ||
            project.category.toLowerCase().includes('machine learning')));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  const handleContactClick = () => {
    if (onOpenContact) {
      onOpenContact();
    } else {
      navigate('/#contact');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 surface-canvas">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-hairline">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to Home</span>
          </Link>

          <div className="hidden sm:block text-xs font-mono text-ink-muted tabular-nums">
            <span>Portfolio</span> / <span className="text-ink-primary font-medium">Projects directory</span>
          </div>
        </div>

        {/* Page Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
            Projects directory · {projects.length} total
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink-primary tracking-tight leading-tight">
            All projects and engineering work
          </h1>
          <p className="mt-3 text-ink-secondary text-base leading-relaxed font-normal">
            Full-stack systems, React user interfaces, API integrations, and applied NLP/ML projects.
          </p>
        </motion.div>

        {/* Search & Category Filter Toolbar (Visible on Desktop lg+, hidden on mobile and tablet) */}
        <div className="hidden lg:block rounded-xl surface-card p-4 mb-10">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center p-1 rounded-lg surface-raised">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'text-ink-primary'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-md surface-card shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-72">
              <Search className="w-4 h-4 stroke-[1.5] text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search title or stack"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2 rounded-lg surface-raised text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-primary p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 stroke-[1.5]" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: EASE_OUT_EXPO
                    }}
                    onClick={() => onSelectProject(project)}
                    className="group relative surface-card rounded-xl overflow-hidden hover:-translate-y-1 hover:border-neutral-400 dark:hover:border-white/30 transition-[transform,border-color] duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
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

                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <p className="text-xs font-mono text-ink-muted mb-2.5 truncate">
                          {project.tags.slice(0, 4).join(' · ')}
                        </p>

                        <h3 className="text-xl font-semibold text-ink-primary transition-colors duration-150 mb-2.5 leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-ink-secondary text-sm leading-relaxed line-clamp-3 mb-6">
                          {project.description}
                        </p>
                      </div>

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
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16 px-6 rounded-xl surface-card">
            <SlidersHorizontal className="w-6 h-6 stroke-[1.5] text-ink-muted mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-ink-primary mb-1">
              No matching projects found
            </h3>
            <p className="text-ink-secondary text-sm max-w-md mx-auto mb-6">
              Try adjusting your search query or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Bottom Contact / Collaboration Banner */}
        <Reveal className="mt-16 rounded-xl surface-card p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary tracking-tight">
              Need a frontend developer for your next build?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary font-normal">
              Available for React interfaces, TypeScript refactors, and REST API integrations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleContactClick}
              className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Mail className="w-4 h-4 stroke-[1.5]" />
              <span>Get in touch</span>
            </button>
            <Link
              to="/services"
              className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap"
            >
              Explore services
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
