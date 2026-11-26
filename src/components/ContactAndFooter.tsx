import { ArrowUp, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactAndFooterProps {
  onOpenPlaceholderModal: (title: string, note: string, fieldHint: string) => void;
}

export function ContactAndFooter({ onOpenPlaceholderModal }: ContactAndFooterProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [composedCopied, setComposedCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (PORTFOLIO_PROFILE.contact.email.isPlaceholder) {
      onOpenPlaceholderModal(
        'Professional Email Placeholder',
        PORTFOLIO_PROFILE.contact.email.placeholderNote,
        PORTFOLIO_PROFILE.contact.email.value
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.contact.email.value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      onOpenPlaceholderModal(
        'Email Address',
        'Copy directly from the contact panel.',
        PORTFOLIO_PROFILE.contact.email.value
      );
    }
  };

  const handlePlaceholderSocial = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    isPlaceholder: boolean,
    note: string,
    displayValue: string
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      onOpenPlaceholderModal(`${label} Profile Link`, note, displayValue);
    }
  };

  const handleComposeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `To: ${PORTFOLIO_PROFILE.name}\nFrom: ${senderName || 'Visitor'} (${senderEmail || 'No email provided'})\n\n${message}`;

    if (!PORTFOLIO_PROFILE.contact.email.isPlaceholder) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
      const body = encodeURIComponent(formatted);
      window.location.href = `mailto:${PORTFOLIO_PROFILE.contact.email.value}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(formatted);
      setComposedCopied(true);
      setTimeout(() => setComposedCopied(false), 3000);
    } catch {
      onOpenPlaceholderModal(
        'Contact Form Note',
        'No backend form service is configured yet. Add your email in src/data/portfolioData.ts or connect a static form endpoint like Formspree when ready.',
        PORTFOLIO_PROFILE.contact.email.value
      );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="border-b border-white/[0.08] bg-[#0B0F17] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Direct Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#8B7CF6]">Contact</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
                Let&apos;s connect.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
                Open to internship conversations, hackathon collaborations, and student engineering opportunities.
              </p>

              <dl className="mt-8 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0F141D]">
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <dt className="flex items-center gap-2 text-xs text-[#7B8496]">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-[#E2E8F0]">
                      {PORTFOLIO_PROFILE.contact.email.value}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy or configure email"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131924] text-[#CBD5E1] transition-colors duration-150 hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                  >
                    {copiedEmail ? <Check className="h-4 w-4 text-[#A598FA]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <div className="px-5 py-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7B8496]">
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PORTFOLIO_PROFILE.contact.linkedin.url}
                      target={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : '_blank'}
                      rel={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
                      onClick={(e) =>
                        handlePlaceholderSocial(
                          e,
                          'LinkedIn',
                          PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder,
                          PORTFOLIO_PROFILE.contact.linkedin.placeholderNote,
                          PORTFOLIO_PROFILE.contact.linkedin.displayUrl
                        )
                      }
                      className="text-sm font-medium text-[#CBD5E1] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-[#8B7CF6]"
                    >
                      {PORTFOLIO_PROFILE.contact.linkedin.displayUrl}
                    </a>
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7B8496]">
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PORTFOLIO_PROFILE.contact.github.url}
                      target={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : '_blank'}
                      rel={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : 'noopener noreferrer'}
                      onClick={(e) =>
                        handlePlaceholderSocial(
                          e,
                          'GitHub',
                          PORTFOLIO_PROFILE.contact.github.isPlaceholder,
                          PORTFOLIO_PROFILE.contact.github.placeholderNote,
                          PORTFOLIO_PROFILE.contact.github.displayUrl
                        )
                      }
                      className="text-sm font-medium text-[#CBD5E1] underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-[#8B7CF6]"
                    >
                      {PORTFOLIO_PROFILE.contact.github.displayUrl}
                    </a>
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="flex items-center gap-2 text-xs text-[#7B8496]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E2E8F0]">
                    {PORTFOLIO_PROFILE.location}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Honest Message Draft / Static-Safe Composer */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0F141D] p-6 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-[#F1F4F9]">
                  Draft a Message
                </h3>
                <p className="mt-1.5 text-sm text-[#9BA4B5]">
                  This static portfolio does not store form submissions on a backend server. Submitting formats your message for email or copies it directly to your clipboard.
                </p>

                <form onSubmit={handleComposeSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#9BA4B5]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Recruiter or collaborator name"
                        className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#090C12] px-3.5 py-2.5 text-sm text-[#F1F4F9] placeholder:text-[#5F687A] focus:border-[#8B7CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#9BA4B5]">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#090C12] px-3.5 py-2.5 text-sm text-[#F1F4F9] placeholder:text-[#5F687A] focus:border-[#8B7CF6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#9BA4B5]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about an internship role, hackathon team, or project inquiry..."
                      className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#090C12] px-3.5 py-2.5 text-sm text-[#F1F4F9] placeholder:text-[#5F687A] focus:border-[#8B7CF6] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7C6DF2] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8E81F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                    >
                      {PORTFOLIO_PROFILE.contact.email.isPlaceholder
                        ? 'Copy Formatted Inquiry'
                        : 'Open in Email App'}
                    </button>

                    {composedCopied && (
                      <p role="status" className="inline-flex items-center gap-1.5 text-xs text-[#A598FA]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inquiry copied to clipboard.</span>
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#090C12] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-[#F1F4F9]">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#7B8496]">
              © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9BA4B5]">
            <a
              href={PORTFOLIO_PROFILE.contact.github.url}
              target={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : '_blank'}
              rel={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : 'noopener noreferrer'}
              onClick={(e) =>
                handlePlaceholderSocial(
                  e,
                  'GitHub',
                  PORTFOLIO_PROFILE.contact.github.isPlaceholder,
                  PORTFOLIO_PROFILE.contact.github.placeholderNote,
                  PORTFOLIO_PROFILE.contact.github.displayUrl
                )
              }
              className="transition-colors duration-150 hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.contact.linkedin.url}
              target={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : '_blank'}
              rel={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
              onClick={(e) =>
                handlePlaceholderSocial(
                  e,
                  'LinkedIn',
                  PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder,
                  PORTFOLIO_PROFILE.contact.linkedin.placeholderNote,
                  PORTFOLIO_PROFILE.contact.linkedin.displayUrl
                )
              }
              className="transition-colors duration-150 hover:text-white"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0F141D] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
