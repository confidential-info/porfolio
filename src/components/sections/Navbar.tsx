import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { NAVLINKS, SOCIAL_LINKS } from "@/data"; // adjust path if needed
// Import your social links data too if you have it
// import { SOCIALS } from "@/data";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Theme logic
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const dark = saved === "dark" || (!saved && prefersDark);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  // Close drawer on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <>
      {/* ===== TOP NAVBAR ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 px-4 sm:px-6 flex items-center justify-between bg-[var(--theme-nav-bg)] backdrop-blur-xl border-b border-[var(--theme-sidebar-border)]">
        {/* Left: Hamburger (mobile) + Logo */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)] transition"
            aria-label="Open menu"
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>

          <a
            href="#home"
            className="flex items-center justify-center w-10 h-10 rounded-xl hover:bg-[var(--theme-primary-muted)] transition"
          >
            <img
              src="/assets/LOGO.png"
              alt="Logo"
              className="w-8 h-8 object-contain"
            />
          </a>
        </div>

        {/* Right: Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex items-center justify-center w-10 h-10 rounded-xl text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)] transition"
        >
          {isDark ? (
            <Sun size={20} strokeWidth={1.8} />
          ) : (
            <Moon size={20} strokeWidth={1.8} />
          )}
        </button>
      </header>

      {/* ===== MOBILE OVERLAY ===== */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ===== MOBILE DRAWER ===== */}
      <aside
        className={`fixed top-0 left-0 z-[70] h-full w-[280px] bg-[var(--theme-sidebar-bg)] backdrop-blur-2xl border-r border-[var(--theme-sidebar-border)]
          transform transition-transform duration-300 ease-out md:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-[var(--theme-sidebar-border)]">
          <div className="flex items-center gap-3">
            <img
              src="/assets/LOGO.png"
              alt="Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="font-medium text-[var(--theme-text-primary)]">Menu</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 p-4">
          {NAVLINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)] transition"
              >
                <Icon size={20} strokeWidth={1.8} />
                <span className="text-sm font-medium">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="mx-5 my-4 border-t border-[var(--theme-sidebar-border)]" />

        {/* Social Links (from your RightSidebar) */}
        <div className="px-5">
          <p className="text-xs text-[var(--theme-text-muted)] uppercase tracking-wider mb-3">
            Connect
          </p>
          <div className="flex flex-col gap-2">
            {SOCIAL_LINKS.map((links) => (
              <div className="flex flex-row items-center pl-4">
                <span className="text-[var(--theme-text-secondary)]">{links.icon}</span>
                <a
                  href={links.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-primary-muted)] text-sm"
                >
                  {links.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
