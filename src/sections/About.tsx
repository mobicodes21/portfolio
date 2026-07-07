import { about, features } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`max-w-6xl mx-auto px-6 md:px-20
  lg:px-20
  xl:px-6 py-10 lg:py-20 border-t border-paper/30 transition-all duration-700 ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
  }`}
    >
      <p className="font-mono font-medium text-2xl text-paper mb-6 md:text-4xl">
        About
      </p>
      <div className="grid lg:grid-cols-[0.9fr_1.2fr] gap-16 mt-8 lg:mt-12">
        {/* Left */}
        <div className=" max-w-2xl space-y-5">
          {about.paragraphs.map((p, i: number) => (
            <p
              key={i}
              className="font-body text-base lg:text-lg leading-relaxed text-ink/85 dark:text-paper/85"
            >
              {p}
            </p>
          ))}
          <p className="font-body text-base lg:text-lg leading-relaxed text-ink/85 dark:text-paper/85">
            I've worked as a Front-End Developer at{" "}
            <a
              href="https://behinrahkar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue hover:text-lightBlue2"
            >
              BehinRahkar
            </a>{" "}
            and{" "}
            <a
              href="https://barman-it.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue hover:text-lightBlue2"
            >
              Barman
            </a>
            , where I collaborated with designers, backend developers, and
            product teams to build production-ready applications. Those
            experiences strengthened my focus on reusable architecture,
            performance, and writing maintainable code.
          </p>
        </div>
        {/* Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 self-start gap-5">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative rounded-2xl border hover:bg-[#101728] border-paper/10 bg-paper/[0.02] p-6 transition-all duration-300 hover:border-blue/30 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(88,166,255, .08)]
            ${item.large && "lg:col-span-2"}`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue/10 border border-blue/20 mb-6 transition group-hover:scale-110">
                  <Icon className="w-6 h-6 text-blue" />
                </div>
                <h3 className="text-paper font-semibold text-lg lg:text-xl mb-3">
                  {item.title}
                </h3>
                <p className="text-paper/60 leading-7">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
