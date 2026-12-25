import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  Github,
  Linkedin,
  Facebook,
  Loader2,
  AlertCircle,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { ProfileData } from '../types';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  profile: ProfileData;
}

const INQUIRY_TOPICS = [
  'Internship / Job',
  'Project Build',
  'General Inquiry'
] as const;

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    topic: InquiryTopic;
    message: string;
  }>({
    name: '',
    email: '',
    topic: 'Internship / Job',
    message: ''
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '4f3278c0-90d4-4b39-be17-54aa94ee3c6f',
          name: formData.name,
          email: formData.email,
          subject: `${formData.topic} from ${formData.name}`,
          inquiry_type: formData.topic,
          message: formData.message,
          from_name: 'Portfolio Contact Form'
        })
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          topic: 'Internship / Job',
          message: ''
        });
      } else {
        setErrorMessage(result.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Web3Forms submit error:', err);
      setErrorMessage('Network error occurred. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 surface-canvas border-b border-hairline">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <Reveal className="max-w-xl mb-12">
          <p className="font-mono text-xs text-ink-muted mb-2 tabular-nums">
            08 · Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
            Get in touch
          </h2>
          <p className="text-ink-secondary text-base mt-3 leading-relaxed font-normal">
            Open to frontend engineering roles, freelance React projects, and technical conversations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Direct Info (5 cols) */}
          <Reveal className="lg:col-span-5 p-6 sm:p-8 rounded-2xl surface-card flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ink-primary">
                  Direct contact
                </h3>
                <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
                  Prefer email directly? Copy the address below or connect on social profiles.
                </p>
              </div>

              {/* Copyable Email */}
              <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-hairline">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-ink-muted">Email</span>
                  {copied && (
                    <span className="font-mono text-[11px] text-ink-primary">Copied</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-mono text-ink-primary hover:opacity-75 transition-opacity truncate"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      copied
                        ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-950 dark:border-white'
                        : 'surface-card text-ink-secondary hover:text-ink-primary'
                    }`}
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 stroke-[2]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location & Availability */}
              <div className="space-y-3 text-sm text-ink-secondary">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 stroke-[1.5] text-ink-muted shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 stroke-[1.5] text-ink-muted shrink-0" />
                  <span>{profile.internshipType} · Replies within 24 hours</span>
                </div>
              </div>
            </div>

            {/* External Profiles */}
            <div className="pt-6 border-t border-hairline flex flex-wrap items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-secondary inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium"
              >
                <Github className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 stroke-[1.5] text-ink-muted group-hover:text-ink-primary transition-colors" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-secondary inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium"
              >
                <Linkedin className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 stroke-[1.5] text-ink-muted group-hover:text-ink-primary transition-colors" />
              </a>
              {profile.facebookUrl && (
                <a
                  href={profile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-secondary inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium"
                >
                  <Facebook className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3 h-3 stroke-[1.5] text-ink-muted group-hover:text-ink-primary transition-colors" />
                </a>
              )}
            </div>
          </Reveal>

          {/* Right Clean Minimal Form (7 cols) */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl surface-card flex flex-col justify-between"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="text-center py-12 space-y-4 my-auto"
                >
                  <div className="w-11 h-11 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink-primary">
                    Message sent
                  </h3>
                  <p className="text-ink-secondary text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. I will review your message and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col justify-between h-full space-y-5"
                >
                  {errorMessage && (
                    <div className="p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-500 dark:text-red-400 text-xs flex items-center gap-2.5">
                      <AlertCircle className="w-4 h-4 stroke-[1.5] shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Clean Segmented Topic Bar */}
                  <div>
                    <span className="block text-xs font-medium text-ink-muted mb-2">
                      Topic
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-raised)] border border-hairline">
                      {INQUIRY_TOPICS.map((topic) => {
                        const active = formData.topic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => setFormData({ ...formData, topic })}
                            className={`py-2 px-2.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer truncate disabled:opacity-50 ${
                              active
                                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                                : 'text-ink-secondary hover:text-ink-primary'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-ink-muted mb-1.5">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg surface-raised text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-ink-muted mb-1.5">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg surface-raised text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex-1 flex flex-col min-h-[140px]">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-ink-muted mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      disabled={isSubmitting}
                      placeholder="Write a short note about your role, project, or timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full flex-1 px-3.5 py-2.5 rounded-lg surface-raised text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors resize-none min-h-[125px] disabled:opacity-50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 stroke-[1.5] animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 stroke-[1.5]" />
                        <span>Send message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
