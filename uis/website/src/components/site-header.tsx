import { navItems } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header id="home" className="sticky top-0 z-20 border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          HealthCore
        </a>

        <nav aria-label="Primary navigation" className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[var(--primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/application"
          className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-strong)]"
        >
          Apply
        </a>
      </div>
    </header>
  );
}
