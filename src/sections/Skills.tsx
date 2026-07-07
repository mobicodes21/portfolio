import { skills } from "../data";
import { useReveal } from "../hooks/useReveal";
export default function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`max-w-6xl mx-auto px-6 md:px-20 lg:px-20 xl:px-6 py-10 lg:py-20 border-t border-paper/30 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <p className="font-mono font-medium text-2xl text-paper mb-6 md:text-4xl">
        Skills
      </p>
      <p className="font-mono font-medium text-sm lg:text-base max-w-lg  md:text-base text-slate mb-6 md:mb-10">
        Technologies and tools that I use to build modern, fast and beautiful
        web applications.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => {
          const Icon = group.icon;

          return (
            <div
              key={group.category}
              className="group rounded-xl text-sm lg:text-base p-5 transition-all duration-300 hover:border-blue/30 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <Icon className="lg:h-8 lg:w-8 text-blue drop-shadow-[0_0_10px_rgba(99,102,241,.45)]" />

                  <h3 className="font-display text-paper font-semibold">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-3 h-px w-16 bg-gradient-to-r from-blue to-transparent" />
              </div>

              {/* Skills */}
              <ul className="flex flex-wrap gap-3">
                {group.items.map((item, i) => (
                  <li
                    key={item}
                    className={`rounded-lg border px-4 py-2 font-mono text-xs lg:text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue/40
                ${
                  i === 0
                    ? `border-blue/60 bg-blue/5
                  `
                    : `border-paper/15 bg-paper/[0.03]
                  `
                }
              `}
                  >
                    <span
                      className={
                        i === 0
                          ? "bg-gradient-to-r from-blue to-lightPurple bg-clip-text text-transparent font-semibold"
                          : "text-paper/90"
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
