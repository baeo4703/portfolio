import { useRef, type MouseEvent } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { projects, type Project } from "../data";
import { GithubIcon } from "./Icons";
import { Reveal, Section } from "./Reveal";

function ProjectCard({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);

  // 마우스를 따라다니는 스포트라이트 효과
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10"
    >
      <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition group-hover:opacity-100 [background:radial-gradient(400px_circle_at_var(--x)_var(--y),rgb(139_92_246/0.12),transparent_60%)]" />
      <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${p.gradient} ${p.featured ? "h-64 md:h-80" : "h-48"}`}>
        <span className="text-7xl drop-shadow-lg transition duration-500 group-hover:scale-125 group-hover:rotate-6">{p.emoji}</span>
        <div className="absolute top-4 left-4 flex gap-2">
          {p.featured && <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur">⭐ Featured</span>}
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-800">{p.status}</span>
        </div>
      </div>
      <div className="relative z-20 flex flex-1 flex-col p-6">
        {p.subtitle && <p className="text-sm font-medium text-brand-500">{p.subtitle}</p>}
        <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-white">{p.title}</h3>
        <p className="mt-2 flex-1 text-zinc-600 dark:text-zinc-400">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="rounded-md bg-brand-500/10 px-2 py-1 font-mono text-xs font-medium text-brand-600 dark:text-brand-400">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex gap-4 text-sm font-semibold empty:hidden">
          {p.demo && (
            <a href={p.demo} className="inline-flex items-center gap-1 hover:text-brand-500">
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} className="inline-flex items-center gap-1.5 hover:text-brand-500">
              <GithubIcon className="size-4" /> Code
            </a>
          )}
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-brand-500">
              <FileText size={16} /> 자세히 보기
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="03 — Projects" title="주요 프로젝트">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1} className={p.featured ? "md:col-span-2" : ""}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
