import type { ProjectItem } from '@/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect?: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
      <button
        type="button"
        onClick={() => onSelect?.(project)}
        className="group relative aspect-16/10 w-full overflow-hidden bg-[#A6A6A6] text-left"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-white/80">
            이미지 준비 중
          </div>
        )}
      </button>

      {/* 본문 영역 */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
        <p className="mt-1 text-xs text-slate-500">
          {project.period} ({project.type})
        </p>

        {/* 기술 스택 태그 */}
        <ul className="mt-3.5 flex flex-wrap gap-1.5">
          {project.stacks.map((stack) => (
            <li
              key={stack}
              className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {stack}
            </li>
          ))}
        </ul>

        {/* 요약 박스 */}
        <div className="mt-4 rounded-xl bg-[#FCF9E3] px-4 py-3 text-xs leading-relaxed text-slate-800">
          <div className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
            <p>{project.summary}</p>
          </div>
        </div>

        {/* 하단 버튼 (카드 높이가 달라도 바닥에 맞춤) */}
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-[#FCD503] px-4 py-2 text-xs font-bold text-slate-900 transition hover:brightness-95"
          >
            GitHub
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[#FCD503] px-4 py-2 text-xs font-bold text-slate-900 transition hover:brightness-95"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}