import { SectionTitle } from "@/components/ui/section-title";
import { clinics } from "@/lib/site-content";

export function LocationsSection() {
  return (
    <section id="locations" className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <SectionTitle
          eyebrow="Locations"
          title="US clinics"
          subtitle="UK clinics operate independently and are not listed on this public website."
        />

        <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Clinic</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Hours</th>
              </tr>
            </thead>
            <tbody>
              {clinics.map((clinic) => (
                <tr key={clinic.name} className="border-t border-[var(--line)] text-slate-700">
                  <td className="px-4 py-3 font-medium text-slate-900">{clinic.name}</td>
                  <td className="px-4 py-3">{clinic.city}</td>
                  <td className="px-4 py-3">{clinic.state}</td>
                  <td className="px-4 py-3">{clinic.phone}</td>
                  <td className="px-4 py-3">{clinic.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
