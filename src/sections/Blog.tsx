import { posts } from "../data";
import { useReveal } from "../hooks/useReveal";

export default function Blog() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="blog"
      ref={ref}
      className={`max-w-5xl mx-auto px-6 py-20 border-t border-paper/30 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <p className="font-mono text-sm text-accent mb-6 md:text-base">Writing</p>
      <ul className="divide-y divide-line max-w-2xl">
        {posts.map((post) => (
          <li key={post.title}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline justify-between gap-4 py-4 group"
            >
              <span className="font-display text-base group-hover:text-accent transition-colors dark:text-paper">
                {post.title}
              </span>
              <span className="font-mono text-xs text-slate whitespace-nowrap">
                {post.date}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
