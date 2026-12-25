import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from '../lib/router';
import {
  Layout,
  Code2,
  Figma,
  Bug,
  Gauge,
  Check,
  ArrowRight,
  Database,
  Search,
  Cpu,
  ChevronRight,
  ChevronDown,
  Clock,
  X,
  ShieldCheck,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface ServicesFullProps {
  onOpenContact?: () => void;
}

interface ServiceCard {
  id: string;
  title: string;
  benefit: string;
  icon: React.ElementType;
  deliverables: string[];
  scopeDetails: {
    timeline: string;
    revisions: string;
    included: string[];
    notIncluded: string[];
  };
}

const serviceList: ServiceCard[] = [
  {
    id: 'react-dev',
    title: 'React / Next.js Web Apps',
    benefit: 'Modular, typed web applications built for speed and long-term maintainability.',
    icon: Code2,
    deliverables: [
      'Clean TypeScript component architecture',
      'Context or Zustand state management',
      'Tailwind CSS styling and responsive layouts',
      'API integration with loading and error states'
    ],
    scopeDetails: {
      timeline: '2–4 weeks (scope-dependent)',
      revisions: '2 rounds of structured revisions included',
      included: [
        'Component structure using React and TypeScript',
        'State management and asynchronous data fetching',
        'Mobile, tablet, and desktop responsive QA',
        'Performance audit targeting Lighthouse > 90'
      ],
      notIncluded: [
        'Complex custom backend architecture from scratch (separate scope)',
        'Copywriting and original brand asset creation'
      ]
    }
  },
  {
    id: 'figma-to-code',
    title: 'Figma to Pixel-Perfect Code',
    benefit: 'Direct translation from Figma files into interactive interfaces without fidelity loss.',
    icon: Figma,
    deliverables: [
      'Consistent spacing, typography, and design tokens',
      'Responsive breakpoints across mobile and desktop',
      'Accessible keyboard focus and hover states',
      'Semantic HTML5 structure'
    ],
    scopeDetails: {
      timeline: '1–2 weeks per core screen set',
      revisions: 'Visual parity sign-off included',
      included: [
        'Exact Figma design token implementation',
        'Custom vector and icon alignment',
        'Interactive state transitions and menus',
        'WCAG 2.1 AA contrast and keyboard checks'
      ],
      notIncluded: [
        'Designing original UI screens in Figma from scratch',
        'Backend server provisioning'
      ]
    }
  },
  {
    id: 'landing-pages',
    title: 'Responsive Landing Pages',
    benefit: 'Fast-loading marketing pages structured clearly around your product proposition.',
    icon: Layout,
    deliverables: [
      'Fast page load and Core Web Vitals optimization',
      'Clear content hierarchy and action sections',
      'Responsive grids across viewports',
      'SEO meta tags, OpenGraph, and analytics hooks'
    ],
    scopeDetails: {
      timeline: '4–7 business days',
      revisions: '2 rounds of layout and copy updates',
      included: [
        'Responsive layout execution',
        'Static build optimization with Vite or Next.js',
        'Form validation and webhook submission hooks',
        'Cross-browser QA verification'
      ],
      notIncluded: [
        'Paid ad campaign management',
        'Video production'
      ]
    }
  },
  {
    id: 'perf-optimization',
    title: 'Performance & SEO Audits',
    benefit: 'Improve Core Web Vitals, reduce bundle weight, and raise Lighthouse scores.',
    icon: Gauge,
    deliverables: [
      'Bundle reduction and route code splitting',
      'Image sizing and modern format delivery',
      'Lighthouse performance and SEO improvements',
      'Written audit notes with reproducible metrics'
    ],
    scopeDetails: {
      timeline: '3–5 business days',
      revisions: '1 verification re-audit after deployment',
      included: [
        'Full performance audit and Web Vitals trace',
        'Direct codebase refactoring for faster loads',
        'Asset priority and caching recommendations',
        'Before and after benchmark comparison'
      ],
      notIncluded: [
        'Third-party hosting or CDN migration fees',
        'Database query tuning unless frontend-triggered'
      ]
    }
  },
  {
    id: 'bug-fixes',
    title: 'Frontend Bug Fixes & Refactoring',
    benefit: 'Targeted diagnosis and resolution of UI defects, layout overflows, and state bugs.',
    icon: Bug,
    deliverables: [
      'Cross-browser and mobile layout fixes',
      'React state-lifecycle and re-render patches',
      'Legacy component refactoring into typed hooks',
      'Clean PR notes documenting root causes'
    ],
    scopeDetails: {
      timeline: '1–3 business days for critical issues',
      revisions: 'Fix verification guarantee included',
      included: [
        'Isolation and reproduction of reported defects',
        'Minimal, non-breaking patch implementation',
        'Verification across affected viewports',
        'Clear pull request comments explaining the fix'
      ],
      notIncluded: [
        'Full platform re-architecture under a bug-fix scope'
      ]
    }
  },
  {
    id: 'api-integration',
    title: 'API & Backend Integration',
    benefit: 'Reliable wiring between frontend views and REST/GraphQL endpoints or Firebase services.',
    icon: Cpu,
    deliverables: [
      'Typed REST and GraphQL client integration',
      'Firebase Auth, Firestore, and Storage setup',
      'Explicit loading, empty, error, and retry states',
      'Clean data caching and optimistic UI updates'
    ],
    scopeDetails: {
      timeline: '1–3 weeks (scope-dependent)',
      revisions: 'Endpoint schema synchronization updates',
      included: [
        'TanStack Query / SWR / Fetch integration with TypeScript',
        'Authentication session handling',
        'Error boundaries and form validation feedback',
        'Typed fixtures for parallel development'
      ],
      notIncluded: [
        'Building distributed enterprise microservices from scratch'
      ]
    }
  }
];

const faqList = [
  {
    id: 'faq-1',
    question: 'How do we get started on a project?',
    answer:
      'Use "Request a quote" or send your overview, timeline, and Figma link via the contact form. I review requirements and reply within 24 hours with clarifying questions, schedule estimates, and next steps.'
  },
  {
    id: 'faq-2',
    question: 'How does payment and milestone tracking work?',
    answer:
      'Fixed-scope projects are typically divided into 2 or 3 milestones (for example, 50% upfront and 50% on final sign-off). Hourly or ongoing contract work is billed weekly or bi-weekly with clear progress logs.'
  },
  {
    id: 'faq-3',
    question: 'Can you work with our existing codebase or backend team?',
    answer:
      'Yes. I regularly work inside existing Git repositories, match team conventions, and coordinate directly with backend engineers on REST or GraphQL contracts.',
    bullets: [
      'Structured Git branches and clear pull request descriptions',
      'Direct coordination over Slack, Discord, or GitHub issues',
      'Practical feedback on API payload shapes and UI states'
    ]
  },
  {
    id: 'faq-4',
    question: 'What is included in post-delivery support?',
    answer:
      'Every project includes 14 days of post-delivery bug fixes and deployment assistance so everything runs smoothly after launch.'
  },
  {
    id: 'faq-5',
    question: 'What timezone do you work in and how do you communicate?',
    answer:
      'I am based in UTC+6 with regular overlap across European, Asia-Pacific, and US morning hours. Updates happen asynchronously via written notes or scheduled calls when needed.'
  },
  {
    id: 'faq-6',
    question: 'Do you offer ongoing retainer or maintenance support?',
    answer:
      'Yes. After initial delivery, monthly retainer hours are available for incremental features, performance checks, and bug fixes.',
    extra: 'Retainer availability is capped so active clients receive prompt turnaround.'
  }
];

const processSteps = [
  {
    step: '01',
    name: 'Discovery & scope',
    icon: Search,
    desc: 'Review Figma files, user flows, and technical requirements to agree on a clear milestone plan.'
  },
  {
    step: '02',
    name: 'Iterative build',
    icon: Code2,
    desc: 'Implement modular TypeScript components with staging previews for structured feedback.'
  },
  {
    step: '03',
    name: 'QA & handoff',
    icon: CheckCircle2,
    desc: 'Verify responsive behavior, accessibility, and performance before clean repository handoff.'
  }
];

const whatYouGetItems = [
  'Readable, typed, and well-structured codebase',
  'Responsive verification across mobile, tablet, and desktop',
  'Direct English communication and regular milestone updates',
  '14 days of post-delivery support after launch'
];

export const ServicesFull: React.FC<ServicesFullProps> = ({ onOpenContact }) => {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const navigate = useNavigate();

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToContact = () => {
    if (selectedService) setSelectedService(null);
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

  const scrollToProjects = () => {
    if (selectedService) setSelectedService(null);
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#projects');
    }
  };

  return (
    <section id="services-full" className="pb-20 surface-canvas">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Page Heading (No top CTA buttons or response time as requested) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-12"
        >
          <p className="font-mono text-xs text-ink-muted mb-2">
            Freelance &amp; contract services
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink-primary">
            Frontend development services
          </h1>
          <p className="mt-3 text-base text-ink-secondary leading-relaxed font-normal">
            React interfaces, pixel-accurate Figma builds, and responsive web applications for startups and product teams.
          </p>
        </motion.div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 items-stretch">
          {serviceList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.id}
                delay={Math.min(idx * 0.05, 0.25)}
                className="group relative rounded-xl surface-card p-6 flex flex-col justify-between h-full hover:-translate-y-1 hover:border-neutral-400 dark:hover:border-white/30 transition-[transform,border-color] duration-200 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neutral-900/50 dark:via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-strong)] flex items-center justify-center text-ink-primary group-hover:scale-105 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-all duration-200">
                      <Icon className="w-4 h-4 stroke-[1.6]" />
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-ink-primary mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-secondary mb-5 leading-relaxed font-normal">
                    {service.benefit}
                  </p>

                  <div className="pt-4 border-t border-hairline space-y-2">
                    <span className="text-xs font-medium text-ink-muted block mb-2">
                      Key deliverables
                    </span>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <Check className="w-4 h-4 stroke-[1.5] text-ink-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-ink-primary hover:underline cursor-pointer"
                  >
                    <span>See scope details</span>
                    <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                  </button>

                  <span className="text-xs font-mono text-ink-muted tabular-nums">
                    {service.scopeDetails.timeline.split('(')[0].trim()}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Value Row: "What You Get" + "Backend Collaboration" */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-7 rounded-xl surface-card p-6 sm:p-8">
            <h4 className="text-lg font-semibold text-ink-primary mb-1.5">
              Included with every engagement
            </h4>
            <p className="text-sm text-ink-secondary mb-6">
              Baseline quality standards covered on every milestone.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-hairline">
              {whatYouGetItems.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <Check className="w-4 h-4 stroke-[1.5] text-ink-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl surface-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-ink-primary mb-2">
                <Database className="w-4 h-4 stroke-[1.5]" />
                <span>Backend collaboration</span>
              </div>
              <h4 className="text-lg font-semibold text-ink-primary mb-2">
                Need API or database coordination?
              </h4>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Frontend-first React developer; able to collaborate on REST APIs and handle focused Node, Express, or SQL/MongoDB tasks when needed.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline text-xs font-mono text-ink-muted">
              Smooth frontend-to-API integration without blocking workflows
            </div>
          </div>
        </Reveal>

        {/* 3-Step Workflow Row */}
        <Reveal className="rounded-xl surface-card p-6 sm:p-8 mb-16">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-mono text-ink-muted mb-1">
              Workflow
            </p>
            <h4 className="text-2xl font-semibold text-ink-primary">
              How engagements run
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-hairline">
            {processSteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg surface-raised flex items-center justify-center text-ink-secondary">
                      <StepIcon className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <span className="text-sm font-mono text-ink-muted tabular-nums">
                      {step.step}
                    </span>
                  </div>
                  <h5 className="text-base font-semibold text-ink-primary">
                    {step.name}
                  </h5>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* CTA Banner (Placed above FAQ as requested) */}
        <Reveal className="rounded-xl surface-card p-6 sm:p-10 mb-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              Have a project in mind or need a frontend specialist?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary mb-6">
              Share your scope and timeline to map out deliverables and next steps.
            </p>

            <div className="flex flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <button
                type="button"
                onClick={scrollToContact}
                className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 flex-1 sm:flex-initial px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer active:scale-[0.98] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] shrink-0" />
              </button>
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-secondary flex-1 sm:flex-initial px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                View projects
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-ink-muted mt-4 font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Typical response time: within 24 hours</span>
            </div>
          </div>
        </Reveal>

        {/* FAQ Section */}
        <div id="services-faq">
          <Reveal className="max-w-2xl mb-8">
            <p className="text-xs font-mono text-ink-muted mb-2">
              FAQ
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              Frequently asked questions
            </h3>
            <p className="text-sm sm:text-base text-ink-secondary mt-2">
              Common questions around project scopes, milestones, and deliverables.
            </p>
          </Reveal>

          <div className="space-y-3">
            {faqList.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl surface-card overflow-hidden hover:border-[var(--border-strong)] transition-colors duration-150"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base font-medium text-ink-primary">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 stroke-[1.5] text-ink-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-ink-primary' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-2 border-t border-hairline text-ink-secondary text-sm leading-relaxed">
                          <p>{faq.answer}</p>
                          {faq.bullets && (
                            <ul className="mt-3 space-y-1.5 pl-1">
                              {faq.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-2 text-ink-secondary text-sm">
                                  <span className="text-ink-primary font-mono text-xs mt-1">—</span>
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {faq.extra && (
                            <p className="mt-3 text-xs font-mono text-ink-muted">
                              {faq.extra}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scope Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-xl surface-card rounded-2xl shadow-2xl p-6 sm:p-8 text-left max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg surface-raised flex items-center justify-center text-ink-secondary shrink-0">
                    <selectedService.icon className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink-primary">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close scope details"
                  className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              <div className="py-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="surface-raised p-3.5 rounded-lg">
                    <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5 mb-1">
                      <Clock className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>Estimated timeline</span>
                    </span>
                    <span className="text-sm font-medium text-ink-primary tabular-nums">
                      {selectedService.scopeDetails.timeline}
                    </span>
                  </div>
                  <div className="surface-raised p-3.5 rounded-lg">
                    <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>Revision policy</span>
                    </span>
                    <span className="text-sm font-medium text-ink-primary">
                      {selectedService.scopeDetails.revisions}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-ink-muted mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-ink-primary" />
                    <span>Included in scope</span>
                  </h4>
                  <div className="space-y-2 surface-raised p-4 rounded-lg">
                    {selectedService.scopeDetails.included.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-ink-secondary">
                        <Check className="w-4 h-4 stroke-[1.5] text-ink-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-ink-muted mb-2.5 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 stroke-[1.5]" />
                    <span>Out of scope</span>
                  </h4>
                  <div className="space-y-2 surface-raised p-4 rounded-lg">
                    {selectedService.scopeDetails.notIncluded.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-ink-muted">
                        <span className="font-mono text-xs mt-0.5">—</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-end">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors flex items-center justify-center gap-2"
                >
                  <span>Request quote for this service</span>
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
