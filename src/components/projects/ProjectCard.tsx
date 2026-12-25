import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="polish-card scroll-reveal group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.name} details`}
        className="relative flex aspect-[1.55] flex-col justify-between overflow-hidden bg-[#efeee9] p-5 text-[var(--dark-text)]"
      >
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.name} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            role="img"
            aria-label={`${project.name} screenshot not provided`}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f3f0e9] to-[#e9e4d8]"
          >
            <span className="font-heading text-3xl font-semibold text-black/55 sm:text-4xl">
              {project.name}
            </span>
          </div>
        )}
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex flex-wrap gap-2">
            {project.category.map((category) => (
              <span
                key={category}
                className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-black/65 backdrop-blur"
              >
                {category}
              </span>
            ))}
          </div>
          <span className="font-heading text-sm text-black/45">
            0{index + 1}
          </span>
        </div>
        {!project.thumbnail && (
          <span className="relative z-10 self-start text-xs text-black/45">
            Project image not provided
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-heading text-xl font-semibold">{project.name}</h2>
        <p className="mt-2 flex-1 text-sm leading-6 text-black/65">
          {project.description}
        </p>
        <ul
          aria-label={`${project.name} technologies`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full bg-black/5 px-3 py-1 text-xs text-black/70"
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-black/10 pt-4 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 font-semibold hover:text-[var(--gold-dark)]"
          >
            View details <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium hover:text-[var(--gold-dark)]"
          >
            <ExternalLink size={15} aria-hidden="true" />
            Repository
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:text-[var(--gold-dark)]"
            >
              Live site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
