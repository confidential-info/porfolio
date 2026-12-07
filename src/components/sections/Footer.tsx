import { SOCIAL_LINKS, NAVLINKS } from "@/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full px-4 sm:px-6 lg:px-8 bg-[var(--theme-footer-bg)] border-t border-[var(--theme-footer-border)]">
      <div className="max-w-7xl mx-auto py-6 sm:py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6">
          {/* Left: Copyright & Brand */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-center sm:text-left">
            <a
              href="#home"
              className="flex items-center justify-center w-10 h-10 rounded-xl hover:bg-white transition"
              aria-label="Go to top"
            >
              <img
                src="/assets/LOGO.png"
                alt="Logo"
                className="w-7 h-7 object-contain"
              />
            </a>
            <p className="text-sm text-[var(--theme-footer-text-muted)]">
              © {currentYear} Nikhil Choudhary. All rights reserved.
            </p>
          </div>

          {/* Center: Nav Links */}
          <nav
            className="hidden md:flex flex-wrap items-center justify-center gap-6"
            aria-label="Footer navigation"
          >
            {NAVLINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-1.5 text-sm text-[var(--theme-footer-text-secondary)] hover:text-black hover:bg-white px-3 py-1.5 rounded-lg transition"
                >
                  <Icon size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Social Links */}
          <div className="flex items-center justify-center sm:justify-end gap-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title={link.label}
                className="flex items-center justify-center w-9 h-9 rounded-xl text-[var(--theme-footer-text-muted)] hover:text-black hover:bg-white transition"
                aria-label={link.label}
              >
                <span className="w-5 h-5 flex items-center justify-center [&_svg]:w-full [&_svg]:h-full">
                  {link.icon}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-[var(--theme-footer-border)]" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-[var(--theme-footer-text-muted)]">
            Built with Next.js, React, Tailwind CSS & TypeScript
          </p>
          <p className="text-xs text-[var(--theme-footer-text-muted)]">
            Designed & Developed by Nikhil Choudhary
          </p>
        </div>
      </div>
    </footer>
  );
}
