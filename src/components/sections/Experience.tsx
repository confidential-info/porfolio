import { EXPERIENCES } from "@/data";

export default function Experience() {
  return (
    <section
      id="work"
      className="relative w-full overflow-hidden py-16 sm:py-20 md:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:pl-28 md:pr-8 lg:px-36">
        {/* Header */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="mb-2 block font-mono text-xs sm:text-sm font-medium uppercase tracking-widest text-[var(--theme-section-text-muted)]">
              Career Path
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--theme-section-text-primary)]">
              Work Experience
            </h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative flex flex-col gap-5 pl-8 sm:pl-9">
          {/* Timeline Spine */}
          <div className="absolute bottom-3 left-[11px] sm:left-3 top-3 w-0.5 rounded-full bg-gradient-to-b from-[var(--theme-primary-light)]/20 to-[var(--theme-primary-dark)]/10" />

          {EXPERIENCES.map((exp, index) => (
            <div
              key={exp.role}
              className="relative animate-item-in"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute -left-8 sm:-left-9 top-5 sm:top-6 flex size-5 sm:size-6 items-center justify-center rounded-full border-2 bg-[var(--theme-card-bg)] transition-all duration-300 ${
                  exp.current
                    ? "border-[var(--theme-accent-cyan)] shadow-[0_0_16px_var(--theme-glow-cyan)]"
                    : "border-[var(--theme-primary-dark)]/30"
                }`}
              >
                <span
                  className={`size-1.5 sm:size-2 rounded-full ${
                    exp.current
                      ? "bg-[var(--theme-accent-cyan)]"
                      : "bg-[var(--theme-text-muted)]"
                  }`}
                />
              </div>

              {/* Card */}
              <article className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] p-4 sm:p-5 md:p-6 transition-all duration-300 ease-out hover:-translate-x-1 hover:border-[var(--theme-card-hover-border)]">
                {/* Card Header */}
                <div className="relative z-10 mb-3 sm:mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="mb-1 text-lg sm:text-xl font-bold tracking-tight text-[var(--theme-text-primary)]">
                      {exp.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--theme-text-secondary)]">
                      <span className="font-semibold text-[var(--theme-text-primary)]">
                        {exp.company}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Period Badge */}
                  <span className="self-start shrink-0 rounded-lg border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[11px] sm:text-xs text-[var(--theme-text-secondary)]">
                    {exp.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="relative z-10 mb-4 sm:mb-5 flex list-disc flex-col items-start gap-1.5 sm:gap-2 pl-4 sm:pl-5 marker:text-[var(--theme-primary-dark)]">
                  {exp.bullets.map((bullet, bIndex) => (
                    <li
                      key={bIndex}
                      className="pl-1 text-sm leading-relaxed text-[var(--theme-text-secondary)]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="relative z-10 flex flex-wrap gap-1.5 sm:gap-2 border-t border-[var(--theme-card-border)] pt-3 sm:pt-4">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md sm:rounded-lg border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[11px] sm:text-xs text-[var(--theme-text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--theme-primary)] hover:bg-[var(--theme-primary-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
