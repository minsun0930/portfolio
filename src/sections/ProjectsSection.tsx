import { SectionTitle } from '@/components/common/SectionTitle';
import { ProjectCard } from '@/components/common/ProjectCard';
import { PROJECTS, type ProjectItem } from '@/data/projects';

interface ProjectSectionProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export function ProjectSection({ onSelectProject }: ProjectSectionProps) {
  return (
    <SectionTitle title="PROJECTS">
      <div className="grid w-full max-w-150 md:max-w-300 grid-cols-1 gap-20 md:gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </SectionTitle>
  );
}