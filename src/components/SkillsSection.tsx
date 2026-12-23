import {
  Code2,
  Database,
  Layers,
  MessageSquare,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";
import { resumeData } from "@/data/resume";

const categoryIcons: Record<string, ReactNode> = {
  "Frameworks & Libraries": (
    <Layers
      className="h-4 w-4 text-indigo-600 dark:text-indigo-400"
      aria-hidden="true"
    />
  ),
  Databases: (
    <Database
      className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
      aria-hidden="true"
    />
  ),
  "Programming Languages": (
    <Code2
      className="h-4 w-4 text-sky-600 dark:text-sky-400"
      aria-hidden="true"
    />
  ),
  "Tools & Platforms": (
    <Wrench
      className="h-4 w-4 text-amber-600 dark:text-amber-400"
      aria-hidden="true"
    />
  ),
  "Languages & Soft Skills": (
    <MessageSquare
      className="h-4 w-4 text-violet-600 dark:text-violet-400"
      aria-hidden="true"
    />
  ),
};

/**
 * Grouped pill badges for fast recruiter scanning of technical and soft skills.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      data-reveal=""
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Capabilities
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technical Skills
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Grouped by stack layer for quick technical screening across frontend,
          backend, databases, and developer tooling.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {resumeData.skillGroups.map((group, idx) => (
          <div
            key={group.category}
            className={`rounded-2xl border border-border bg-surface p-6 shadow-sm transition-colors hover:border-indigo-500/35 ${
              idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-surface-muted">
                {categoryIcons[group.category]}
              </span>
              <h3 className="font-display text-base font-bold text-foreground">
                {group.category}
              </h3>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full border border-border bg-surface-muted/70 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
