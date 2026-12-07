import { useState } from "react";
import { NAVLINKS } from "@/data";

export default function LeftSidebar() {
  const [activeLink, setActiveLink] = useState("#home");

  return (
    <aside className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 w-14 py-3 bg-[var(--theme-sidebar-bg)] backdrop-blur-xl border border-[var(--theme-sidebar-border)] rounded-2xl shadow-2xl flex-col items-center">
      {/* Nav Links */}
      <nav className="flex flex-col items-center gap-3 w-full px-2">
        {NAVLINKS.map((link) => {
          const Icon = link.icon;
          const isActive = activeLink === link.href;

          return (
            <a
              key={link.href}
              href={link.href}
              title={link.label}
              onClick={() => setActiveLink(link.href)}
              className={`group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200
                ${isActive
                  ? "bg-[var(--theme-primary)] text-[var(--theme-text-inverse)] shadow-[0_0_20px_var(--theme-glow-primary)]"
                  : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)]"
                }`}
            >
              <Icon size={22} strokeWidth={1.8} />

              {/* Tooltip */}
              <span className="absolute left-[60px] z-50 whitespace-nowrap rounded-md bg-[var(--theme-surface-sunken)] px-3 py-2 text-xs text-[var(--theme-text-primary)] shadow-xl opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all pointer-events-none border border-[var(--theme-card-border)]">
                {link.label}
              </span>

              {/* Active Indicator */}
              {isActive && (
                <span className="absolute -left-2 w-1 h-7 rounded-full bg-[var(--theme-primary)]" />
              )}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}