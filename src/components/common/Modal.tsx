import { useEffect } from "react";
import type { ProjectItem } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { detail } = project;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="flex flex-col max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 상단 헤더 */}
        <div className="shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="project-modal-title"
                className="text-xl font-bold text-slate-900 sm:text-2xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {project.period} ({project.type})
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="모달 닫기"
              className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 기술 스택 */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stacks.map((stack) => (
            <li
              key={stack}
              className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {stack}
            </li>
          ))}
        </ul>

        {/* 링크 행 */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline"
            >
              <span>🔗</span>
              <span>프로젝트 URL</span>
            </a>
          )}

          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline"
            >
              <span>🔗</span>
              <span>Figma URL</span>
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline"
          >
            <span>🔗</span>
            <span>GitHub</span>
          </a>
        </div>

        {/* [CHANGED] 단일 readme 박스 → 섹션별 렌더링 + 내부 스크롤 박스 */}
        <div className="mt-6 flex-1 space-y-6 overflow-y-auto rounded-xl border border-slate-300 p-5 text-sm leading-relaxed text-slate-800 sm:p-6">
          {/* [ADDED] 1. 개요 및 제작 의도 */}
          <section>
            <h3 className="text-base font-bold text-slate-900">
              개요 및 제작 의도
            </h3>
            <p className="mt-2 whitespace-pre-line">
              {detail?.overview ?? project.readme ?? project.summary}
            </p>
          </section>

          {/* [ADDED] 2. 주요 기능 */}
          {detail?.features && detail.features.length > 0 && (
            <section>
              <h3 className="text-base font-bold text-slate-900">주요 기능</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {detail.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* [ADDED] 3. 트러블슈팅 */}
          {detail?.troubleshooting && detail.troubleshooting.length > 0 && (
            <section>
              <h3 className="text-base font-bold text-slate-900">트러블슈팅</h3>
              <div className="mt-2 space-y-3">
                {detail.troubleshooting.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1.5 text-slate-700">
                      <span className="font-medium text-slate-900">문제:</span>{" "}
                      {item.problem}
                    </p>
                    <p className="mt-1 text-slate-700">
                      <span className="font-medium text-slate-900">해결:</span>{" "}
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
