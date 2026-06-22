import { SectionTitle } from "@/components/ui/section-title";
import { services } from "@/lib/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <SectionTitle
          eyebrow="Services"
          title="Comprehensive outpatient care"
          subtitle="Evidence-based care with coordinated specialists and preventive programmes."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
