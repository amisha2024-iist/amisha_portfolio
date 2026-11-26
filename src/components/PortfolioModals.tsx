import { ExternalLink, FolderGit2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenPlaceholderModal: (title: string, note: string, fieldHint: string) => void;
}

export function ProjectModal({ project, onClose, onOpenPlaceholderModal }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    kind: 'Repository' | 'Live Demo'
  ) => {
    if (url.startsWith('#placeholder')) {
      e.preventDefault();
      onOpenPlaceholderModal(
        `${project.title} — ${kind}`,
        `No verified ${kind.toLowerCase()} URL is attached yet. Update this project's URL inside src/data/portfolioData.ts when available.`,
        url
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0F141D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div className="text-xs text-[#9BA4B5]">
            <span className="font-mono tabular-nums text-[#7B8496]">{project.index}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">
              ·
            </span>
            <span>{project.association}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131924] text-[#CBD5E1] transition-colors hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CF6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#131924]">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-sm text-[#9BA4B5]">
              {project.screenshotNote}
            </div>
          )}
        </div>

        <div className="space-y-5 p-6 sm:p-7">
          <div>
            <h3 id="project-modal-title" className="font-display text-xl font-semibold text-[#F1F4F9]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#A598FA]">{project.subtitle}</p>
          </div>

          <p className="text-sm leading-relaxed text-[#B8C0CF]">{project.description}</p>

          <div className="border-t border-white/[0.08] pt-4">
            <h4 className="text-xs font-medium text-[#7B8496]">Exact Contribution</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">{project.contribution}</p>
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            <h4 className="text-xs font-medium text-[#7B8496]">{project.stackLabel}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            <a
              href={project.githubUrl}
              onClick={(e) => handleLink(e, project.githubUrl, 'Repository')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#131924] px-4 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/25 hover:text-white"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>View Repository</span>
            </a>
            <a
              href={project.demoUrl}
              onClick={(e) => handleLink(e, project.demoUrl, 'Live Demo')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#131924] px-4 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/25 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>View Live Demo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PlaceholderModalProps {
  info: { title: string; note: string; fieldHint: string } | null;
  onClose: () => void;
}

export function PlaceholderNoticeModal({ info, onClose }: PlaceholderModalProps) {
  useEffect(() => {
    if (!info) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#0F141D] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="placeholder-modal-title" className="font-display text-lg font-semibold text-[#F1F4F9]">
            {info.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#131924] text-[#CBD5E1] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#B8C0CF]">{info.note}</p>

        <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#090C12] px-3.5 py-2.5 font-mono text-xs text-[#A598FA]">
          {info.fieldHint}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#7C6DF2] px-4 py-2 text-xs font-medium text-white hover:bg-[#8E81F6]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
