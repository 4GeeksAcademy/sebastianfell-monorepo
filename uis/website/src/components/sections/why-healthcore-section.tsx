import { SectionTitle } from "@/components/ui/section-title";
import { whyHealthCore } from "@/lib/site-content";

export function WhyHealthCoreSection() {
  return (
    <section className="border-y border-[var(--line)] bg-white px-6 py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1fr_1.2fr]">
        <SectionTitle
          eyebrow="Why HealthCore"
          title="Care accessibility is our competitive edge"
          subtitle="We combine operations scale with local clinical responsiveness."
        />

        <ul className="grid gap-4 sm:grid-cols-2">
          {whyHealthCore.map((item) => (
            <li key={item} className="rounded-2xl border border-[var(--line)] bg-slate-50 p-5 text-sm text-slate-700">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
