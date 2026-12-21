import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mb-8 flex justify-center">
        <Image
          src="/xdravynx-labs.jpeg"
          alt="xDravynx Labs - Websites / Apps / Digital Innovation"
          width={420}
          height={160}
          priority
          className="h-auto w-full max-w-[420px] object-contain mix-blend-screen sm:max-w-[480px]"
        />
      </div>

      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
        David Thayer
      </h1>
      <p className="mt-2 text-xl font-medium text-zinc-300 sm:text-2xl">
        Full-Stack Web Developer
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Building responsive, dark-first web applications and REST APIs with{" "}
        <span className="text-zinc-200">React</span>,{" "}
        <span className="text-zinc-200">Next.js</span>,{" "}
        <span className="text-zinc-200">Node.js</span>, and{" "}
        <span className="text-zinc-200">MongoDB</span>.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
        >
          View Projects
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href="https://github.com/xDravynx"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 transition hover:border-zinc-500 hover:bg-zinc-800"
        >
          <Image
            src="/github-lockup.svg"
            alt="GitHub"
            width={110}
            height={28}
            className="h-6 w-auto brightness-0 invert"
          />
        </a>
      </div>
    </section>
  );
}