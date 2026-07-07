import { projects } from "../data";
import { useReveal } from "../hooks/useReveal";
import { ProjectCard } from "../ui/ProjectCard";
export default function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`max-w-6xl mx-auto px-6 md:px-20 lg:px-20 xl:px-6 py-10 lg:py-20 border-t border-paper/30 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <p className="font-mono font-medium text-2xl text-paper mb-6 md:text-4xl">
        Projects
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectCard project={projects[1]} featured />
        <ProjectCard project={projects[0]} featured />

        {/* <div className="flex flex-col gap-6"> */}
        {/* <ProjectCard project={projects[2]} /> */}
        {/* </div> */}
      </div>
    </section>
  );
}
