import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from '../lib/router';
import {
  Layout,
  Code2,
  Figma,
  Bug,
  RefreshCw,
  Gauge,
  Check,
  ArrowRight,
  Clock,
  Database,
  Layers,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface ServicesPreviewProps {
  onOpenContact?: () => void;
}

type ServiceCategory = 'all' | 'builds' | 'ui-fixes' | 'optimization';

interface PreviewServiceCard {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  icon: React.ElementType;
  title: string;
  benefit: string;
  timeline: string;
  revisions: string;
  bestFor: string;
  deliverables: string[];
}

const filterTabs: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'builds', label: 'Web Apps' },
  { id: 'ui-fixes', label: 'Design & Fixes' },
  { id: 'optimization', label: 'Speed & SEO' }
];

const allServices: PreviewServiceCard[] = [
  {
    id: 'landing-page',
    category: 'builds',
    categoryLabel: 'Web build',
    icon: Layout,
    title: 'Responsive Website & Landing Page',
    benefit: 'Fast-loading marketing pages structured for clarity across desktop and mobile viewports.',
    timeline: '4–7 days',
    revisions: '2 structured rounds',
    bestFor: 'Product launches, SaaS marketing sites, and personal brands',
    deliverables: [
      'Mobile-first responsive layout with Tailwind CSS',
      'Measured interactions and clear conversion hierarchy',
      'Semantic HTML structure ready for deployment'
    ]
  },
  {
    id: 'react-spa',
    category: 'builds',
    categoryLabel: 'Application',
    icon: Code2,
    title: 'React Web Application UI',
    benefit: 'Component-driven web applications built with clean TypeScript architecture.',
    timeline: '2–4 weeks',
    revisions: '2 structured rounds',
    bestFor: 'Dashboards, portals, and interactive SaaS frontends',
    deliverables: [
      'Reusable, modular React components',
      'Predictable state management and client routing',
      'REST API integration with loading and error states'
    ]
  },
  {
    id: 'figma-to-react',
    category: 'ui-fixes',
    categoryLabel: 'Design handoff',
    icon: Figma,
    title: 'Figma to React Translation',
    benefit: 'Direct 1:1 implementation from Figma files into production-ready React components.',
    timeline: '1–2 weeks',
    revisions: 'Visual parity sign-off',
    bestFor: 'Design teams turning approved Figma specs into live code',
    deliverables: [
      'Consistent typography, spacing, and design tokens',
      'Interactive hover, focus, and keyboard states',
      'Maintainable, documented component folders'
    ]
  },
  {
    id: 'ui-fixes',
    category: 'ui-fixes',
    categoryLabel: 'Debugging',
    icon: Bug,
    title: 'UI Fixes & Frontend Debugging',
    benefit: 'Focused resolution of CSS layout issues, broken responsive views, and React state bugs.',
    timeline: '1–3 days',
    revisions: 'Fix guarantee',
    bestFor: 'Shipping teams blocked by layout overflow or state regressions',
    deliverables: [
      'Cross-browser and mobile viewport layout fixes',
      'State lifecycle and re-render bug patches',
      'Overflow, alignment, and stacking fixes'
    ]
  },
  {
    id: 'redesign',
    category: 'ui-fixes',
    categoryLabel: 'Modernization',
    icon: RefreshCw,
    title: 'Website Redesign & UI Refresh',
    benefit: 'Modernize existing web interfaces into coherent, accessible user experiences.',
    timeline: '1–2 weeks',
    revisions: '2 structured rounds',
    bestFor: 'Outdated interfaces needing refined hierarchy and dark/light themes',
    deliverables: [
      'Consistent design system and type hierarchy',
      'Light and dark theme support',
      'Cleaner user flows and responsive structure'
    ]
  },
  {
    id: 'performance-seo',
    category: 'optimization',
    categoryLabel: 'Performance',
    icon: Gauge,
    title: 'Performance & SEO Foundations',
    benefit: 'Improve page speed and search indexing with sound frontend engineering basics.',
    timeline: '3–5 days',
    revisions: 'Post-deploy re-audit',
    bestFor: 'Slow React/Vite apps needing higher Core Web Vitals scores',
    deliverables: [
      'Core Web Vitals and Lighthouse improvements',
      'Asset optimization and lazy-loading',
      'Semantic landmarks and OpenGraph metadata'
    ]
  }
];

export const ServicesPreview: React.FC<ServicesPreviewProps> = ({ onOpenContact }) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [inspectedService, setInspectedService] = useState<PreviewServiceCard | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredServices =
    selectedCategory === 'all'
      ? allServices
      : allServices.filter((service) => service.category === selectedCategory);

  useEffect(() => {
    setActiveServiceIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (!inspectedService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedService]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollPosition = container.scrollLeft;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 350;
    const newIndex = Math.round(scrollPosition / cardWidth);
    setActiveServiceIndex(Math.min(Math.max(0, newIndex), Math.max(0, filteredServices.length - 1)));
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
    setActiveServiceIndex(index);
  };

  const handleRequestQuote = () => {
    if (inspectedService) setInspectedService(null);
    if (onOpenContact) {
      onOpenContact();
    } else {
      const contactElem = document.getElementById('contact');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#contact');
      }
    }
  };

  return (
    <section
      id="services"
      className="relative py-20 lg:py-24 surface-canvas border-b border-hairline overflow-hidden"
    >
      {/* Subtle Monochrome Architectural Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-35 dark:opacity-25"
          style={{
            backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 100%)'
          }}
        />
        <motion.div
          animate={{
            x: [-25, 35, -25],
            y: [-15, 25, -15]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-[12%] w-[400px] h-[400px] rounded-full blur-3xl bg-neutral-900/[0.04] dark:bg-white/[0.04]"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header + Monochrome Filter Controls + Desktop Slider Arrows */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
              03 · Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary">
              Frontend development services
            </h2>
            <p className="mt-3 text-base text-ink-secondary leading-relaxed font-normal">
              React interfaces, Figma-to-code implementation, and responsive websites crafted for startups and product teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
            {/* Functional Monochrome Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter frontend services"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-raised)] border border-hairline overflow-x-auto max-w-full scrollbar-none"
            >
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop slider arrows */}
            {filteredServices.length > 1 && (
              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={slideLeft}
                  disabled={activeServiceIndex === 0}
                  className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                    activeServiceIndex === 0
                      ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                      : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                  }`}
                  aria-label="Previous service"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>

                <button
                  type="button"
                  onClick={slideRight}
                  disabled={activeServiceIndex >= filteredServices.length - 1}
                  className={`w-9 h-9 rounded-lg border border-hairline flex items-center justify-center transition-colors duration-150 ${
                    activeServiceIndex >= filteredServices.length - 1
                      ? 'surface-canvas text-ink-muted opacity-40 cursor-not-allowed'
                      : 'surface-card text-ink-secondary hover:text-ink-primary hover:bg-[var(--bg-raised)] cursor-pointer'
                  }`}
                  aria-label="Next service"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Service Cards Slider Track */}
        <div>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 scroll-smooth"
          >
            {filteredServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: EASE_OUT_EXPO
                  }}
                  className="group relative snap-start shrink-0 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline p-6 flex flex-col justify-between min-h-[380px] hover:-translate-y-1 hover:border-neutral-400 dark:hover:border-white/30 transition-[transform,border-color,box-shadow] duration-200 overflow-hidden shadow-xs"
                >
                  {/* Top Monochrome Hairline Highlight on Card Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div>
                    {/* Top Row: Crisp Monochrome Icon + Editorial Metadata */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-strong)] flex items-center justify-center text-ink-primary group-hover:scale-105 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-all duration-200">
                        <Icon className="w-4 h-4 stroke-[1.6]" />
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs text-ink-muted tabular-nums">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-ink-primary mb-2 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ink-secondary mb-5 leading-relaxed font-normal">
                      {service.benefit}
                    </p>

                    <div className="pt-4 border-t border-hairline space-y-2.5">
                      <span className="text-xs font-medium text-ink-muted block">
                        Key deliverables
                      </span>
                      {service.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                          <Check className="w-4 h-4 stroke-[1.6] text-ink-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Card Footer: Quick Scope Trigger + Turnaround */}
                  <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setInspectedService(service)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ink-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>Scope &amp; timeline</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>

                    <span className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted tabular-nums whitespace-nowrap">
                      <Clock className="w-3 h-3 stroke-[1.5]" />
                      <span>{service.timeline}</span>
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile-only bottom bar: View all on left + Dots on right */}
          <div className="mt-6 flex sm:hidden items-center justify-between gap-3 border-t border-hairline pt-5">
            <Link
              to="/services"
              className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer active:scale-[0.98] transition-colors whitespace-nowrap"
            >
              <Layers className="w-4 h-4 stroke-[1.5] shrink-0" />
              <span>View all</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5] shrink-0" />
            </Link>

            <div className="flex items-center gap-1.5">
              {filteredServices.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-150 cursor-pointer ${
                    activeServiceIndex === index
                      ? 'w-6 bg-neutral-900 dark:bg-white'
                      : 'w-2 bg-[var(--border-strong)]'
                  }`}
                  aria-label={`Go to service slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Backend-Aware Note (Hidden on mobile, visible on sm+) */}
        <Reveal delay={0.1} className="hidden sm:flex rounded-xl bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-hairline hover:border-neutral-400 dark:hover:border-white/30 transition-colors duration-200 p-6 mt-10 mb-8 flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-strong)] flex items-center justify-center text-ink-primary shrink-0">
              <Database className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                <span className="text-ink-primary font-medium">Backend collaboration</span>
                <span aria-hidden="true">·</span>
                <span>REST APIs · Node.js · Express · PostgreSQL · MongoDB</span>
              </div>
              <p className="text-sm text-ink-secondary mt-1">
                Frontend-first React developer; able to coordinate on API schemas and handle focused backend or database tasks when needed.
              </p>
            </div>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary hover:underline shrink-0 self-end sm:self-center whitespace-nowrap"
          >
            <span>Explore full workflow</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </Reveal>

        {/* Desktop/Tablet Action Buttons (Hidden on mobile, visible on sm+) */}
        <Reveal delay={0.15} className="hidden sm:flex flex-col items-center justify-center gap-3 mt-4">
          <div className="flex flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRequestQuote}
              className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5] shrink-0" />
            </button>
            <Link
              to="/services"
              className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Layers className="w-4 h-4 stroke-[1.5] text-ink-secondary shrink-0" />
              <span>View all services ({allServices.length})</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-muted font-mono tabular-nums mt-1">
            <Clock className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Typical response time: within 24 hours</span>
          </div>
        </Reveal>
      </div>

      {/* Quick Scope Preview Modal */}
      <AnimatePresence>
        {inspectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setInspectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-lg surface-card rounded-2xl shadow-2xl p-6 sm:p-7 text-left max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-strong)] flex items-center justify-center text-ink-primary shrink-0">
                    <inspectedService.icon className="w-4 h-4 stroke-[1.6]" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-ink-muted block">
                      {inspectedService.categoryLabel}
                    </span>
                    <h3 className="text-lg font-semibold text-ink-primary leading-snug">
                      {inspectedService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedService(null)}
                  aria-label="Close service scope"
                  className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              <div className="py-5 space-y-5">
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {inspectedService.benefit}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="surface-raised p-3.5 rounded-lg">
                    <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5 mb-1">
                      <Clock className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>Estimated timeline</span>
                    </span>
                    <span className="text-sm font-medium text-ink-primary tabular-nums">
                      {inspectedService.timeline}
                    </span>
                  </div>
                  <div className="surface-raised p-3.5 rounded-lg">
                    <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>Revisions</span>
                    </span>
                    <span className="text-sm font-medium text-ink-primary">
                      {inspectedService.revisions}
                    </span>
                  </div>
                </div>

                <div className="surface-raised p-4 rounded-lg">
                  <span className="text-xs font-medium text-ink-muted block mb-1">
                    Ideal for
                  </span>
                  <p className="text-sm text-ink-primary">
                    {inspectedService.bestFor}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-ink-muted mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-ink-primary" />
                    <span>Core deliverables</span>
                  </h4>
                  <div className="space-y-2 surface-raised p-4 rounded-lg">
                    {inspectedService.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-ink-secondary">
                        <Check className="w-4 h-4 stroke-[1.5] text-ink-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
                <Link
                  to="/services"
                  onClick={() => setInspectedService(null)}
                  className="text-xs font-medium text-ink-secondary hover:text-ink-primary hover:underline whitespace-nowrap"
                >
                  Compare all 6 services
                </Link>
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Request a quote</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
