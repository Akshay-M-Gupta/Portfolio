import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  Layers,
} from "lucide-react";
import { useState } from "react";
import { resumeData } from "@/data/resume";
import { GitHubIcon } from "./BrandIcons";

const filterCategories = ["All", "Full-Stack", "AI", "ML & Python", "Frontend / UI"];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const visibleProjects =
    selectedCategory === "All"
      ? resumeData.projects
      : resumeData.projects.filter((project) =>
          project.category.includes(selectedCategory)
        );

  return (
    <section
      id="projects"
      data-reveal=""
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Selected Work
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Production full-stack MERN applications, role-based access workflows,
            and Google Gemini AI integrations.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface p-1 shadow-xs"
        >
          {filterCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-accent text-accent-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const isExpanded = expandedId === project.id;
          const spanFull = visibleProjects.length > 1 && visibleProjects.length % 2 === 1 && index === 0;
          return (
            <article
              key={project.id}
              className={`group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-md ${
                spanFull ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Live
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {project.date}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {project.title}
                </h3>

                <p className="mt-1 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  Role: {project.role}
                </p>

                <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Architecture Notes</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="mt-2 space-y-1.5 rounded-xl border border-border/80 bg-surface-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                      <p>{project.architectureNote}</p>
                      {project.developmentLevel && (
                        <p><strong>Level:</strong> {project.developmentLevel}</p>
                      )}
                      {project.datasetMeta && (
                        <p><strong>Dataset:</strong> {project.datasetMeta}</p>
                      )}
                      {project.scopeLimitations && (
                        <p><strong>Scope &amp; Limitations:</strong> {project.scopeLimitations}</p>
                      )}
                      {project.screenshot && (
                        <img
                          src={project.screenshot}
                          alt={`${project.title} live preview`}
                          className="mt-2 w-full rounded-lg border border-border object-cover"
                          loading="lazy"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-border/80 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-indigo-700 dark:hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                          project.liveUrl
                            ? "border border-border bg-surface-muted/70 text-foreground hover:border-indigo-500/40 hover:bg-surface-muted"
                            : "flex-1 bg-accent text-accent-foreground hover:bg-indigo-700 dark:hover:bg-indigo-500"
                        }`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
