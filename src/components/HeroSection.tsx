import { ArrowRight, Mail } from "lucide-react";
import { resumeData } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

/**
 * Above-the-fold conversion-focused hero section introducing Akshay Gupta,
 * primary/secondary CTAs, and social profile links.
 */
export function HeroSection() {
  const { hero, socials, contact } = resumeData;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 z-0 flex justify-center overflow-hidden blur-3xl"
      >
        <div className="h-72 w-[44rem] rounded-full bg-gradient-to-tr from-indigo-500/15 via-sky-400/10 to-emerald-400/10 dark:from-indigo-500/20 dark:via-sky-500/10 dark:to-emerald-500/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="leading-snug">{hero.statusBadge}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {hero.name}
          </h1>

          <p className="mt-3 font-display text-xl font-semibold tracking-tight text-indigo-600 dark:text-indigo-400 sm:text-2xl">
            {hero.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-700 dark:hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:border-indigo-500/40 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{hero.secondaryCta.label}</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-indigo-500/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-indigo-500/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>

              <a
                href={socials.email}
                aria-label={`Email ${contact.email}`}
                title={contact.email}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-indigo-500/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
