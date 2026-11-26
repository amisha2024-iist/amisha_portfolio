import { ACHIEVEMENTS, EDUCATION, EXPERIENCE_TIMELINE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <>
      {/* Experience and Leadership Timeline */}
      <section id="experience" className="border-b border-white/[0.08] bg-[#090C12] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8B7CF6]">Experience and Leadership</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
              Hackathon exposure, campus community, and technical research.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
              A chronological record of student leadership and problem-solving participation—with explicit slots ready for verified dates.
            </p>
          </div>

          <ol className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-white/[0.1] sm:before:left-[19px]">
            {EXPERIENCE_TIMELINE.map((item) => (
              <li key={item.id} className="relative pl-11 sm:pl-14">
                {/* Timeline index node */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.15] bg-[#0F141D] font-mono text-xs tabular-nums text-[#A598FA] sm:h-10 sm:w-10"
                >
                  {item.index}
                </span>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0F141D] p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F1F4F9]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#A598FA]">
                        {item.organization}
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#7B8496] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#B8C0CF]">{item.summary}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-sm text-[#9BA4B5]">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7B8496]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Achievements & Activities */}
      <section id="achievements" className="border-b border-white/[0.08] bg-[#0B0F17] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8B7CF6]">Achievements and Activities</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
              Verified participation and community involvement.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
              Documented accurately without fabricated awards, rankings, or selection claims. Add verified dates and certificate links when ready.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0F141D]">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-7"
              >
                <div className="sm:col-span-4">
                  <h3 className="font-display text-base font-semibold text-[#F1F4F9]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#A598FA]">{item.context}</p>
                </div>

                <div className="sm:col-span-5">
                  <p className="text-sm leading-relaxed text-[#B8C0CF]">{item.description}</p>
                </div>

                <div className="space-y-1 font-mono text-xs text-[#7B8496] sm:col-span-3 sm:text-right">
                  <p>{item.datePlaceholder}</p>
                  <p>{item.proofPlaceholder}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-b border-white/[0.08] bg-[#090C12] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#8B7CF6]">Education</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
                Academic foundation in Computer Science.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0F141D] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-xl font-semibold text-[#F1F4F9]">
                    {EDUCATION.institution}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#A598FA] shrink-0">
                    {EDUCATION.graduation}
                  </span>
                </div>

                <p className="mt-2 text-base text-[#D2D8E4]">{EDUCATION.degree}</p>
                <p className="mt-1 text-sm text-[#9BA4B5]">
                  <span>{EDUCATION.status}</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span>{EDUCATION.location}</span>
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="text-xs font-medium text-[#7B8496]">Relevant Coursework</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {EDUCATION.coursework.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
