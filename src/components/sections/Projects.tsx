import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PROJECTS } from "@/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden py-16 sm:py-20 md:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:pl-28 md:pr-8 lg:px-36">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:gap-5">
          <div>
            <span className="mb-2 block font-mono text-xs sm:text-sm font-medium uppercase tracking-widest text-[var(--theme-text-primary)]">
              Seleted Works
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--theme-text-primary)]">
              Featured Projects
            </h2>
          </div>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {PROJECTS.map((project) => {
              const architecture = project.tech;
              const Icon = project.type_icon;

              return (
                <CarouselItem
                  key={project.id}
                  className="pl-4 basis-full md:basis-1/2"
                >
                  <article className="group relative flex h-full min-h-[320px] sm:min-h-80 flex-col justify-between gap-4 sm:gap-5 overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--theme-card-border)] bg-gradient-to-b from-[var(--theme-primary-muted)]/40 via-[var(--theme-card-bg)] to-[var(--theme-card-bg)] p-4 sm:p-5 md:p-6 transition-all duration-300 hover:border-[var(--theme-primary)]/50 hover:shadow-[0_0_30px_var(--theme-glow-primary)]">
                    {/* Project Details */}
                    <div>
                      <div className="mb-3 sm:mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[var(--theme-text-muted)]">
                            {String(project.id).padStart(2, "0")}
                          </span>

                          <span className="rounded-full border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] px-2 py-0.5 sm:py-1 font-mono text-[11px] sm:text-xs text-[var(--theme-accent-cyan)]">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <h3 className="mb-2 text-lg sm:text-xl font-bold tracking-tight text-[var(--theme-text-primary)] transition-colors group-hover:text-[var(--theme-primary)]">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[var(--theme-text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    {/* Architecture Flow */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-xl border border-[var(--theme-card-border)] bg-[var(--theme-surface-sunken)] px-2.5 sm:px-3 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs text-[var(--theme-text-primary)]">
                      {architecture.map((tech, index) => (
                        <div
                          key={`${project.id}-${tech}`}
                          className="flex items-center gap-1.5 sm:gap-2"
                        >
                          <span className="rounded-md border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] px-2 py-1">
                            {tech}
                          </span>
                          {index < architecture.length - 1 && (
                            <span className="text-[var(--theme-accent-cyan)]">
                              -
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--theme-card-border)] pt-3 sm:pt-4">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--theme-text-muted)]">
                        <Icon className="size-4" />
                        {project.type}
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Navigation Arrows */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center sm:justify-end gap-3">
            <CarouselPrevious className="static size-10 translate-y-0 border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-primary)] hover:border-[var(--theme-primary)] hover:bg-[var(--theme-primary-muted)] hover:text-[var(--theme-primary)] disabled:opacity-40" />
            <CarouselNext className="static size-10 translate-y-0 border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text-primary)] hover:border-[var(--theme-primary)] hover:bg-[var(--theme-primary-muted)] hover:text-[var(--theme-primary)] disabled:opacity-40" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
