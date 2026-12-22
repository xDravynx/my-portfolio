import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center">
          <Image
            src="/logo.png"
            alt="xDravynx Labs"
            width={420}
            height={160}
            priority
            className="h-10 w-auto object-contain mix-blend-screen sm:h-24"
          />
        </a>

        <nav className="hidden items-center gap-6 text-sm text-zinc-400 sm:flex">
          <a href="#projects" className="transition hover:text-zinc-100">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-zinc-100">
            Skills
          </a>
          <a href="#about" className="transition hover:text-zinc-100">
            About
          </a>
          <a
            href="#contact"
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-500/20"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}