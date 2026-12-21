import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/40">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-zinc-100 transition group-hover:text-emerald-300">
            {project.title}
          </h3>
          <div className="flex items-center gap-3 text-zinc-400">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub`}
              className="transition hover:text-zinc-100"
            >
              
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} Live Demo`}
                className="transition hover:text-emerald-400"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}