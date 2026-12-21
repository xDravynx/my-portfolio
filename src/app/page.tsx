import { Code2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        <Hero />

        <section
          id="projects"
          className="scroll-mt-20 border-t border-zinc-800/80 py-16"
        >
          <div className="mb-10 flex items-center gap-3">
            <Code2 className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
              Featured Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <Skills />

        <section
          id="about"
          className="scroll-mt-20 border-t border-zinc-800/80 py-16"
        >
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-zinc-50">
            About
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
            I&apos;m a full-stack web developer pursuing a B.S. in Web Development
            at <span className="text-zinc-200">Full Sail University</span>{" "}
            (expected December 2027). I focus on clean, modular
            architecture—pairing modern React and Next.js frontends with
            reliable Node.js, Express, and MongoDB backends. I build and
            experiment under{" "}
            <span className="font-mono text-zinc-200">xDravynx Labs</span>.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}