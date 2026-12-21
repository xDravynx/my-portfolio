import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-950/50 py-12"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Let&apos;s connect</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Open to 2027 software developer internships and web dev collaborations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:you@example.com"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
          >
            <Mail className="h-4 w-4" />
            Email Me
          </a>
          <a
            href="https://github.com/xDravynx"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 transition hover:border-zinc-600"
          >
            <Image
              src="/github-lockup.svg"
              alt="GitHub"
              width={96}
              height={24}
              className="h-5 w-auto brightness-0 invert"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/david-thayer-90989858/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-lg text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100"
          >
            <i className="fa-brands fa-linkedin" />
          </a>
        </div>
      </div>
    </footer>
  );
}