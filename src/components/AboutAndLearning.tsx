import { ABOUT_STORY, CURRENTLY_LEARNING, PORTFOLIO_PROFILE } from '../data/portfolioData';

export function AboutAndLearning() {
  return (
    <>
      {/* About Me Section */}
      <section id="about" className="border-b border-white/[0.08] bg-[#090C12] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#8B7CF6]">About</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
                Grounded in computer science, curious about applied AI.
              </h2>
              <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-sm text-[#9BA4B5]">
                <p>
                  <span className="text-[#6F788A]">Institution:</span>{' '}
                  <span className="text-[#E2E8F0]">IIST, Indore</span>
                </p>
                <p>
                  <span className="text-[#6F788A]">Standing:</span>{' '}
                  <span className="tabular-nums text-[#E2E8F0]">{PORTFOLIO_PROFILE.currentStanding}</span>
                </p>
                <p>
                  <span className="text-[#6F788A]">Focus Areas:</span>{' '}
                  <span className="text-[#E2E8F0]">{PORTFOLIO_PROFILE.careerInterests.join(' · ')}</span>
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              {ABOUT_STORY.map((paragraph, idx) => (
                <p key={idx} className="max-w-3xl text-base leading-[1.75] text-[#B8C0CF]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Currently Learning Section */}
      <section id="learning" className="border-b border-white/[0.08] bg-[#0B0F17] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#8B7CF6]">Currently Learning</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
                Consistent skill building across core CS and GenAI.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#7B8496]">
              Maintained in <code className="font-mono text-[#9BA4B5]">CURRENTLY_LEARNING</code> inside{' '}
              <code className="font-mono text-[#9BA4B5]">src/data/portfolioData.ts</code> for effortless updates.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CURRENTLY_LEARNING.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0F141D] p-6 transition-colors duration-150 hover:border-white/[0.16]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7B8496]">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span>{item.statusLabel}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#F1F4F9]">
                    {item.topic}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9BA4B5]">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
