import {
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { resumeData } from "@/data/resume";

/**
 * Education and NPTEL academic certification section.
 */
export function EducationSection() {
  const { education } = resumeData;

  return (
    <section
      id="education"
      data-reveal=""
      className="border-t border-border/70 bg-surface-muted/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Academic Background & Certification
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Education
          </h2>
        </div>

        <div className="mt-8 space-y-5">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    {education.degree} — {education.institution}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-4 w-4 text-indigo-500"
                        aria-hidden="true"
                      />
                      {education.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm">
                      <Calendar
                        className="h-4 w-4 text-indigo-500"
                        aria-hidden="true"
                      />
                      Duration: {education.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-5 py-3 sm:self-center">
                <Award
                  className="h-5 w-5 text-indigo-600 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    CGPA
                  </p>
                  <p className="font-display text-2xl font-extrabold leading-none text-foreground">
                    {education.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  {education.certification.title}
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-foreground sm:text-lg">
                  {education.certification.subject}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex w-fit items-center rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                Issued by {education.certification.issuer}
              </span>
              {education.certification.certificateUrl && (
                <a
                  href={education.certification.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
