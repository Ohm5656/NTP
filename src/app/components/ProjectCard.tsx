import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import { Project } from "../../data/projects";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  project: Project;
  loading: "eager" | "lazy";
}

export function ProjectCard({ project, loading }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={project.coverImage}
          alt={project.titleTh}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading={loading}
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#1a3a6b]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:text-sm">
          {project.categoryTh}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={17} className="shrink-0 text-[#dc2626]" />
          <span>{project.locationTh ?? project.location ?? "ประเทศไทย"}</span>
        </div>

        <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-[#1a3a6b] sm:text-[22px]">
          {project.titleTh}
        </h3>
        <p className="mb-5 line-clamp-3 flex-1 text-sm leading-7 text-gray-600 sm:text-[15px]">
          {project.descriptionTh}
        </p>

        <div className="border-t border-slate-100 pt-4">
          <Link
            to="/contact"
            aria-label={`ติดต่อสอบถามเกี่ยวกับ ${project.titleTh}`}
            className="group/link inline-flex items-center gap-2 rounded-sm font-semibold text-[#1a3a6b] transition-colors hover:text-[#dc2626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626] focus-visible:ring-offset-4"
          >
            สนใจงานลักษณะนี้? ปรึกษาทีมงาน
            <ArrowRight
              size={18}
              className="transition-transform group-hover/link:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
