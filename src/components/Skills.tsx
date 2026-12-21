import { skillGroups } from "@/data/projects";

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16"
    >
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-zinc-50">
        Skills & Tooling
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              {group.label}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}