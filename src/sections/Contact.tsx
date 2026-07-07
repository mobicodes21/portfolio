import { profile } from "../data";
import { useReveal } from "../hooks/useReveal";
import { Mail, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`relative overflow-hidden px-6 md:px-20 lg:px-20 xl:px-6 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="relative z-10 max-w-6xl mx-auto py-10 lg:py-20 border-t border-paper/30">
        {/* Glow */}
        <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-blue/15 blur-[120px] opacity-70 -z-10 pointer-events-none" />

        <div className="absolute right-24 bottom-0 h-56 w-56 rounded-full bg-lightPurple/10 blur-[100px] opacity-60 -z-10 pointer-events-none" />

        <p className="font-mono font-medium text-2xl text-paper mb-6 md:text-4xl">
          Contact
        </p>

        <h2 className="font-mono font-medium text-sm md:text-base lg:text-base max-w-lg text-paper mb-10">
          Let's build something meaningful together.
        </h2>

        <div className="flex items-center gap-4 w-full sm:w-fit max-w-full px-4 py-4 rounded-2xl border border-lightBlue/20">
          <Mail className="text-accent w-5 h-5 lg:w-6 lg:h-6 shrink-0" />

          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-sm sm:text-base lg:text-lg bg-gradient-to-r from-blue to-lightPurple bg-clip-text text-transparent break-all"
          >
            {profile.email}
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-10 font-mono text-sm text-paper">
          <div className="group flex items-center justify-center gap-4 xs:border-r border-paper/30 pr-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 font-mono text-paper/80 hover:text-paper transition"
            >
              <FaGithub className="text-2xl lg:text-3xl text-accent" />

              <span>GitHub</span>

              <ArrowRight className="w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="group flex items-center justify-center gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 font-mono text-paper/80 hover:text-paper transition"
            >
              <FaLinkedin className="text-2xl lg:text-3xl text-accent" />

              <span>LinkedIn</span>

              <ArrowRight className="w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
