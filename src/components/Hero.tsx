import { ArrowDownToLine, ArrowUpRight, Check, Github, Linkedin, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { HERO_SUMMARY_STRIP, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumePdf';

interface HeroProps {
  onOpenPlaceholderModal: (title: string, note: string, fieldHint: string) => void;
}

export function Hero({ onOpenPlaceholderModal }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<'idle' | 'downloaded'>('idle');

  const handleDownloadResume = async () => {
    await triggerResumeDownload();
    setResumeStatus('downloaded');
    setTimeout(() => setResumeStatus('idle'), 2600);
  };

  const handleExternalLinkClick = (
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

  return (
    <section id="home" className="border-b border-white/[0.08] bg-[#090C12] pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#9BA4B5] sm:text-sm">
                <span>B.Tech Computer Science Engineering</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span>Indore, India</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums">Class of 2028</span>
              </p>

              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {PORTFOLIO_PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-[#D2D8E4] sm:text-xl">
                {PORTFOLIO_PROFILE.tagline}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#9BA4B5]">
                {PORTFOLIO_PROFILE.introParagraph}
              </p>
            </div>

            {/* Action Cluster & Verified Social Channels */}
            <div className="mt-9 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#7C6DF2] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8E81F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                >
                  <span>View My Projects</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0F141D] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/25 hover:bg-[#141B27] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                >
                  {resumeStatus === 'downloaded' ? (
                    <>
                      <Check className="h-4 w-4 text-[#A598FA]" aria-hidden="true" />
                      <span>Resume PDF Saved</span>
                    </>
                  ) : (
                    <>
                      <ArrowDownToLine className="h-4 w-4 text-[#9BA4B5]" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-[#CBD5E1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/[0.04] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                >
                  Let&apos;s Connect
                </a>
              </div>

              {/* Clean Social Affordances */}
              <div className="flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5">
                <span className="text-xs font-medium text-[#7B8496]">Profiles</span>
                <a
                  href={PORTFOLIO_PROFILE.contact.github.url}
                  target={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : '_blank'}
                  rel={PORTFOLIO_PROFILE.contact.github.isPlaceholder ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleExternalLinkClick(
                      e,
                      'GitHub',
                      PORTFOLIO_PROFILE.contact.github.isPlaceholder,
                      PORTFOLIO_PROFILE.contact.github.placeholderNote,
                      PORTFOLIO_PROFILE.contact.github.displayUrl
                    )
                  }
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7CF6]"
                >
                  <Github className="h-4 w-4 text-[#9BA4B5]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PORTFOLIO_PROFILE.contact.linkedin.url}
                  target={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : '_blank'}
                  rel={PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleExternalLinkClick(
                      e,
                      'LinkedIn',
                      PORTFOLIO_PROFILE.contact.linkedin.isPlaceholder,
                      PORTFOLIO_PROFILE.contact.linkedin.placeholderNote,
                      PORTFOLIO_PROFILE.contact.linkedin.displayUrl
                    )
                  }
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7CF6]"
                >
                  <Linkedin className="h-4 w-4 text-[#9BA4B5]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="#contact"
                  aria-label="Contact email section"
                  className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7CF6]"
                >
                  <Mail className="h-4 w-4 text-[#9BA4B5]" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F141D]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#131924] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_PROFILE.portraitImage}
                    alt="Portrait of Amisha Namdev, B.Tech Computer Science Engineering student"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-3 bg-[#131924] p-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#0F141D] text-[#8B7CF6]">
                      <User className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-[#E2E8F0]">Amisha Namdev</p>
                    <p className="max-w-xs text-xs text-[#9BA4B5]">
                      Add your portrait photo in <code className="font-mono text-[#CBD5E1]">public/assets/</code> and update{' '}
                      <code className="font-mono text-[#CBD5E1]">portraitImage</code> in <code className="font-mono text-[#CBD5E1]">src/data/portfolioData.ts</code>.
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-3.5 text-xs text-[#9BA4B5]">
                <span>{PORTFOLIO_PROFILE.portraitCaption}</span>
                <span className="font-mono tabular-nums text-[#7B8496]">Indore, IN</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Summary Strip */}
        <dl className="mt-12 grid grid-cols-2 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0F141D] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_SUMMARY_STRIP.map((item) => (
            <div key={item.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <dt className="text-xs font-medium text-[#7B8496]">{item.label}</dt>
              <dd className="mt-1.5 font-display text-sm font-semibold text-[#F1F4F9] tabular-nums sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
