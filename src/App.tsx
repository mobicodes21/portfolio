import Nav from "./sections/Nav.js";
import Hero from "./sections/Hero.js";
import About from "./sections/About.js";
import Skills from "./sections/Skills.js";
import Projects from "./sections/Projects.js";
import Blog from "./sections/Blog.js";
import Contact from "./sections/Contact.js";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("/test-data.json")
      .then((res) => res.json())
      .then((data) => console.log(data));
  }, []);
  return (
    <div className="font-body text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* <Blog /> */}
        <Contact />
      </main>
      <footer className="border-t border-paper/30 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-2">
          <p className="font-mono text-xs text-slate">
            © {new Date().getFullYear()}{" "}
            <span className="text-paper/80">Mobina Alimohammadi</span>. All
            rights reserved.
          </p>

          <p className="font-mono text-xs text-slate">
            Designed & Built with <span className="text-accent">React</span>,
            <span className="text-accent"> Tailwind CSS</span> and{" "}
            <span className="text-accent"> TypeScript</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
