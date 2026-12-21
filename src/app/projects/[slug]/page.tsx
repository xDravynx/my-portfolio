import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { featuredProjects } from "@/data/projects";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      <h1 className="mt-8 text-4xl font-bold tracking-tight text-zinc-50">
        {project.title}
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-zinc-400">
        {project.summary}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-4 border-t border-zinc-800 pt-8">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
        >
          <Github className="h-4 w-4" />
          View Source
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </main>
  );
}