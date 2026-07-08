import { ArrowRight } from "lucide-react";
import { profile } from "../data";
export default function Hero() {
  return (
    <section
      className="max-w-6xl mx-auto px-6 md:px-20
  lg:px-20
  xl:px-6 py-10 lg:py-20 border-t border-paper/30 transition-all duration-700"
    >
      {/* Background */}
      <div className="absolute right-24 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[160px]" />
      <div className="absolute right-10 top-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-blue/10 blur-[170px]" />
      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-[#090d18]/90 to-transparent" />{" "}
      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink pointer-events-none" />
      {/* Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-500/10 blur-[180px]" />
      {/* Content */}
      <div
        className=" relative
    z-10
    mx-auto
    flex
    max-w-5xl
    lg:max-w-7xl
    items-center
    lg:items-center
    justify-center
    lg:justify-between
    p-6
    my-20
    md:my-20
    lg:mt-32
    xl:px-0
    pt-16
    lg:pt-0
    lg:pb-0"
      >
        {/* LEFT */}

        <div className="lg:max-w-lg max-w-xl">
          <div>
            <h1 className="font-display text-4xl font-bold sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl leading-tight tracking-tight bg-gradient-to-r from-blue to-lightPurple bg-clip-text text-transparent">
              {profile.name}
            </h1>
            <p className=" font-mono text-sm sm:text-base lg:text-lg flex items-center gap-2 text-slate dark:text-paper mt-3">
              {profile.role}
            </p>
            <p className="font-body text-sm sm:text-base lg:text-lg text-ink/70 dark:text-paper/70 mt-6 max-w-xl leading-7">
              {profile.tagline}
            </p>

            <div className="mt-10 flex gap-5">
              <a
                href="#projects"
                className="rounded-xl bg-blue-500 px-4 py-3 text-sm sm:px-5 lg:px-6 lg:text-base font-semibold text-white transition hover:scale-105 hover:bg-blue-400"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-white/20 px-4 py-3 text-sm sm:px-5 lg:px-6 lg:text-base text-white transition hover:bg-white/5"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:block lg:text-sm xl:text-base absolute top-[45%] xl:top-1/2 lg:right-20 xl:right-20 -translate-y-1/2 bg-ink text-paper dark:text-ink rounded-xl px-6 py-4 xl:px-10 xl:py-8 font-mono shadow-sm lg:max-w-md xl:max-w-xl lg:w-[350px] xl:w-[460px] border border-paper/10 bg-paper/[0.02] lg:space-y-1 xl:space-y-1">
          {" "}
          <div className="flex gap-1.5 lg:m-2 xl:m-0 xl:mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-paper/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-lightPurple/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue/70" />
          </div>
          <p>
            <span className="lg:pl-2 xl:pl-0 text-lightBlue2">
              const dev ={" "}
            </span>
            <span className="text-lightPurple">{"{"}</span>
          </p>
          <p className="lg:pl-6 xl:pl-4 text-lightBlue">
            name: <span className="text-lightBlue2/70">"{profile.name}"</span>,
          </p>
          <p className="lg:pl-6 xl:pl-4 text-lightBlue">
            role: <span className="text-lightGreen">"{profile.role}"</span>,
          </p>
          <p className="lg:pl-6 xl:pl-4 text-lightBlue flex items-center gap-2">
            available:
            <span className="w-3 h-3 rounded-full bg-green animate-pulse" />
            <span className="text-green">Open to Work</span>,
          </p>
          <p className="lg:pl-6 xl:pl-4 text-lightBlue">
            skills:{" "}
            <span className="bg-gradient-to-r from-lightGreen to-lightBlue bg-clip-text text-transparent">
              ["React", "Next.js", "TypeScript"]
            </span>
            ,
          </p>
          <p className="lg:pl-6 xl:pl-4 text-lightBlue">
            passion:{" "}
            <span className="text-lightGreen">
              "Clean UI & Meaningful Code"
            </span>
          </p>
          <p className="lg:pl-4 xl:pl-0 text-lightPurple">{"}"}</p>
        </div>
      </div>
    </section>
  );
}
