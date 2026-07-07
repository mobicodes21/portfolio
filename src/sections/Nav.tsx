import { useEffect, useState } from "react";
import { profile } from "../data";
import { Sun, MoonStar } from "lucide-react";
const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  // { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/90 dark:bg-ink/90 backdrop-blur-sm border-b border-b-paper/30">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display font-semibold lg:text-xl tracking-tight text-paper"
        >
          <span className="bg-gradient-to-r from-blue to-accentCode bg-clip-text text-transparent">
            Mobina
          </span>{" "}
          Alimohammadi
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-slate dark:text-paper">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-blue transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-center gap-4">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm border border-white/20  px-4 py-3 sm:px-5 lg:px-6 lg:text-base rounded-xl text-white
              transition
              hover:bg-white/5"
          >
            Resume
          </a>
          {/* <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className=" rounded-2xl transition-colors 
              hover:bg-white/5  bg-slate/20   dark:text-paper"
          >
            <span
              className={`relative w-12 h-10 flex items-center justify-center rounded-xl scale-105`}
            >
              <Sun
                size={20}
                className={`absolute transition-all duration-300 ${
                  isDark
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 -rotate-90 scale-50"
                }`}
              />
              <MoonStar
                size={20}
                className={`absolute transition-all duration-300 ${
                  isDark
                    ? "opacity-0 rotate-90 scale-50"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              />
            </span>
          </button> */}
        </div>
      </nav>
    </header>
  );
}
