import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenPlaceholderModal: (title: string, note: string, fieldHint: string) => void;
}

const FILTER_TABS: Array<'All' | ProjectItem['category']> = [
  'All',
  'AI & GenAI',
  'IoT & Sustainability',
  'Engineering Research',
];

export function ProjectsSection({ onSelectProject, onOpenPlaceholderModal }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectItem['category']>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    title: string,
    kind: 'Repository' | 'Live Demo'
  ) => {
    if (url.startsWith('#placeholder')) {
      e.preventDefault();
      onOpenPlaceholderModal(
        `${title} — ${kind}`,
        `No verified ${kind.toLowerCase()} link has been added yet. Update the project entry inside src/data/portfolioData.ts once your link is public.`,
        url
      );
    }
  };

  return (
    <section id="projects" className="border-b border-white/[0.08] bg-[#0B0F17] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8B7CF6]">Featured Projects</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F4F9] sm:text-3xl">
              Concepts, technical research, and hackathon prototypes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
              Each entry clearly distinguishes technical concepts, technologies explored, and my exact contribution.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0F141D] p-1 self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6] ${
                    isSelected
                      ? 'bg-[#7C6DF2] text-white'
                      : 'text-[#9BA4B5] hover:text-[#F1F4F9]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F141D] transition-colors duration-150 hover:border-white/[0.18]"
              >
                <div>
                  {/* 4:3 Project Visual Slot */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#131924] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                  >
                    {!hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                        <Layers className="h-7 w-7 text-[#8B7CF6]" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#E2E8F0]">{project.title}</p>
                        <p className="text-xs text-[#7B8496]">{project.screenshotNote}</p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F141D]/80 to-transparent" />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#090C12]/85 px-2.5 py-1 text-[11px] font-medium text-[#E2E8F0]">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#9BA4B5]">
                      <span className="font-mono tabular-nums text-[#7B8496]">{project.index}</span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span>{project.association}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#F1F4F9]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#A598FA]">{project.subtitle}</p>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#B8C0CF]">
                      {project.description}
                    </p>

                    <div className="mt-4 border-t border-white/[0.08] pt-4">
                      <p className="text-xs font-medium text-[#7B8496]">My Contribution</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9BA4B5]">
                        {project.contribution}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/[0.08] pt-4">
                      <p className="text-xs font-medium text-[#7B8496]">{project.stackLabel}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#F1F4F9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#A598FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                  >
                    <span>Case Summary</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      onClick={(e) => handleLinkClick(e, project.githubUrl, project.title, 'Repository')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-[#9BA4B5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                    <a
                      href={project.demoUrl}
                      onClick={(e) => handleLinkClick(e, project.demoUrl, project.title, 'Live Demo')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-[#9BA4B5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CF6]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
