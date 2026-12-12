import { Project } from "../../data/projects";
import { ProjectCard } from "./ProjectCard";
import { cn } from "./ui/utils";

interface ProjectGalleryGridProps {
  projects: Project[];
  className?: string;
  eagerImageCount?: number;
}

export function ProjectGalleryGrid({
  projects,
  className,
  eagerImageCount = 3,
}: ProjectGalleryGridProps) {
  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 md:gap-x-7 md:gap-y-12 xl:grid-cols-3 xl:gap-x-8 xl:gap-y-14",
          className,
        )}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            loading={index < eagerImageCount ? "eager" : "lazy"}
          />
        ))}
      </div>
    </>
  );
}
