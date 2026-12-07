
import { SKILLS } from "@/data";
import { useState } from "react";

type SkillItem = {
  name: string;
  category: string;
  label: string;
};

const ITEMS: SkillItem[] = SKILLS.flatMap((category) =>
  category.skill.map((item) => ({
    name: item,
    category: category.category,
    label: category.label,
  }))
);

const FILTERS = [
  { label: `All ${ITEMS.length}`, category: "all" },
  ...SKILLS.map((skill) => ({
    label: skill.title,
    category: skill.category,
  })),
];

export default function Skills() {
  const [filter, setFilter] = useState("all");

  const firstTrack = ITEMS.slice(0, Math.ceil(ITEMS.length / 2));
  const secondTrack = ITEMS.slice(Math.ceil(ITEMS.length / 2));

  const firstTrackLoop = [...firstTrack, ...firstTrack];
  const secondTrackLoop = [...secondTrack, ...secondTrack];

  const activeCategory = SKILLS.find((item) => item.category === filter);

  const head =
    filter === "all"
      ? "Full-Stack & Core Languages:"
      : `${activeCategory?.title}:`;

  const body =
    filter === "all"
      ? "Building responsive web interfaces, scalable server-side systems, and efficient software solutions."
      : (activeCategory?.description ?? "");

  return (
    <section id="skills" className="relative w-full overflow-hidden py-24">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:pl-28 md:pr-8 lg:px-36">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--theme-text-primary)]">
            Skills
          </h2>

          {/* Dynamic Filters */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item.category}
                onClick={() => setFilter(item.category)}
                aria-pressed={filter === item.category}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all duration-300 ${
                  filter === item.category
                    ? "bg-[var(--theme-primary-muted)] border-[var(--theme-primary)] text-[var(--theme-primary)] shadow-[0_0_20px_var(--theme-glow-primary)]"
                    : "border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-secondary)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-text-primary)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Description Banner */}
        <div className="mb-6 rounded-xl border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] px-4 py-3 text-sm leading-relaxed">
          <strong className="mr-1.5 font-semibold text-[var(--theme-text-primary)]">{head}</strong>
          <span className="text-[var(--theme-text-secondary)]">{body}</span>
        </div>

        {/* Dual Track Marquee */}
        <div className="group relative flex flex-col gap-4 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* First Track */}
          <div className="flex w-max gap-3 animate-scroll-left group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {firstTrackLoop.map((item, index) => (
              <span
                key={`first-${item.name}-${item.category}-${index}`}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 font-mono text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  filter === "all"
                    ? "border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-primary)]"
                    : item.category === filter
                    ? "border-[var(--theme-primary)]/50 bg-[var(--theme-primary-muted)] shadow-[0_8px_22px_-10px_var(--theme-glow-primary)] text-[var(--theme-primary)]"
                    : "border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-muted)] opacity-25 scale-95"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--theme-primary-dark)]" />

                {item.name}

                <span className="rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[var(--theme-surface-sunken)] text-[var(--theme-text-muted)]">
                  {item.label}
                </span>
              </span>
            ))}
          </div>

          {/* Second Track */}
          <div className="flex w-max gap-3 animate-scroll-right delay-[7s] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {secondTrackLoop.map((item, index) => (
              <span
                key={`second-${item.name}-${item.category}-${index}`}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 font-mono text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  filter === "all"
                    ? "border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-primary)]"
                    : item.category === filter
                    ? "border-[var(--theme-primary)]/50 bg-[var(--theme-primary-muted)] shadow-[0_8px_22px_-10px_var(--theme-glow-primary)] text-[var(--theme-primary)]"
                    : "border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-muted)] opacity-25 scale-95"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--theme-primary-dark)]" />

                {item.name}

                <span className="rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[var(--theme-surface-sunken)] text-[var(--theme-text-muted)]">
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
