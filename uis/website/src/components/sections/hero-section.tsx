import { hero } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-gradient-to-br from-cyan-950 via-cyan-900 to-slate-900 px-6 py-24 text-white">
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">HealthCore Digital</p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">{hero.title}</h1>
        <p className="mt-6 max-w-3xl text-lg text-cyan-100">{hero.subtitle}</p>
        <a
          href={hero.ctaHref}
          className="mt-10 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-cyan-950 transition-transform hover:-translate-y-0.5"
        >
          {hero.cta}
        </a>
      </div>
    </section>
  );
}
