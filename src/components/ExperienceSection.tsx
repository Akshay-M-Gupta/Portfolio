import { Briefcase, Calendar, FileCheck2, MapPin } from "lucide-react";
import { resumeData } from "@/data/resume";

/**
 * Clean vertical timeline displaying internship work experience at Depple Soft Tech
 * with verified completion letter links.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-reveal=""
      className="border-t border-border/70 bg-surface-muted/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Career Timeline
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Work Experience
          </h2>
        </div>

        <div className="relative mt-10 pl-7 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-border sm:left-3.5"
          />

          <div className="space-y-8">
            {resumeData.experience.map((item) => (
              <article key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-7 flex h-6 w-6 items-center justify-center rounded-full border-2 border-indigo-500 bg-background shadow-sm sm:-left-9 sm:h-7 sm:w-7"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-500" />
                </span>

                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-colors hover:border-indigo-500/40">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground sm:text-xl">
                        {item.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          <span>{item.company}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.date}
                      </span>

                      {item.completionLetterUrl && (
                        <a
                          href={item.completionLetterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Completion Letter</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Skills:
                    </span>
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
