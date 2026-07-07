import { ArrowUpRight } from "lucide-react";
import { Project } from "../data";
export type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`
    group flex flex-col
    rounded-xl
    border border-paper/10
    bg-paper/[0.02]
    p-5 lg:p-6
    h-full
    hover:bg-[#101728]
  `}
    >
      {/* Screen Shots */}
      <div
        className={`overflow-hidden rounded-xl border border-paper/10 bg-[#0f172a]
        ${featured ? "h-36 md:h-56" : "h-56"}`}
      >
        <div className="flex items-center gap-2 px-3 py-2 border-b border-paper/10">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400"></span>
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            <span className="w-2 h-2 rounded-full bg-[#4ade80]"></span>
            <div className="flex-1 h-4 rounded-full bg-paper/5 border border-paper/10" />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
        </div>
      </div>

      {/* Content */}
      <div className="mt-4 flex flex-col flex-1">
        <h3
          className={`font-semibold text-paper ${featured ? "text-xl mt-5" : "text-md mt-5"}`}
        >
          {project.title}
        </h3>
        <p
          className={`text-paper/60 leading-relaxed
          ${featured ? "mt-5 text-base lg:text-lg" : "mt-3 text-base line-clamp-2"}`}
        >
          {project.description}
        </p>
        <div
          className={`flex flex-wrap  ${featured ? "gap-2 mt-6" : "gap-2 mt-4"}`}
        >
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs text-paper/70 border border-paper/10 bg-paper/5 hover:border-blue/30 hover:bg-blue/10 rounded-full px-3 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
        <div
          className={`flex items-center justify-between font-mono text-sm hover:gap-3 group-hover:translate-x-1 ${
            featured ? "mt-8" : "mt-auto pt-8"
          }`}
        >
          {" "}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue font-medium  hover:text-lightBlue2 transition-colors"
          >
            Live
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-paper/70 hover:text-paper transition-colors"
          >
            Code
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </article>
  );
}
