import { BrainCircuit, Code2, Cpu, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  'cs-core': Cpu,
  'ai-genai': BrainCircuit,
  'tools-tech': Terminal,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.08] bg-[#090C12] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8B7CF6]">Technical Skills</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
            Languages, core foundations, and tools I work with.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
            Organized across academic foundations and hands-on exploration—presented clearly without arbitrary proficiency scores.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0F141D] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs tabular-nums text-[#7B8496]">
                        {category.index}.
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#F1F4F9]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#9BA4B5]">{category.subtitle}</p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131924] text-[#A598FA]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Clean hairline grid of skills (zero pill enclosures) */}
                  <ul className="mt-6 grid grid-cols-1 divide-y divide-white/[0.06] border-t border-white/[0.08] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-6">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between border-b border-white/[0.06] py-2.5 text-sm text-[#D2D8E4]"
                      >
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
