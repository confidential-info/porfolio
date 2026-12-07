import { SOCIAL_LINKS } from "@/data";

export default function RightSidebar() {
  return (
    <aside className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40  flex-col items-center gap-4 py-5 bg-[var(--theme-sidebar-bg)] backdrop-blur-xl border border-[var(--theme-sidebar-border)] rounded-2xl shadow-2xl">
      {/* Social Media Links */}
      <nav className="flex flex-col items-center gap-3 w-full px-2">
        {SOCIAL_LINKS.map((link) => {
          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              title={link.label}
              className="group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)]"
            >
              <span className="w-6 h-6 flex items-center justify-center [&_svg]:w-full [&_svg]:h-full">
                {link.icon}
              </span>

              {/* Tooltip */}
              <span className="absolute right-[60px] z-50 whitespace-nowrap rounded-md bg-[var(--theme-surface-sunken)] px-3 py-2 text-xs text-[var(--theme-text-primary)] shadow-xl opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all pointer-events-none border border-[var(--theme-card-border)]">
                {link.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
