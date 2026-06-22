import { SectionTitle } from "@/components/ui/section-title";
import { contact } from "@/lib/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-[var(--line)] bg-white px-6 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <SectionTitle eyebrow="Contact" title="Patient support channels" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard label="General enquiries" value={contact.email} href={`mailto:${contact.email}`} />
          <ContactCard label="Austin HQ" value={contact.hqPhone} href="tel:+15123408800" />
          <ContactCard label="Miami" value={contact.miamiPhone} href="tel:+13055107700" />
          <ContactCard label="UK (London)" value={contact.ukPhone} href="tel:+442079460100" />
        </div>
      </div>
    </section>
  );
}

type ContactCardProps = {
  label: string;
  value: string;
  href: string;
};

function ContactCard({ label, value, href }: ContactCardProps) {
  return (
    <a href={href} className="rounded-2xl border border-[var(--line)] bg-slate-50 p-5 transition-colors hover:border-[var(--primary)]">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-base font-semibold text-slate-900">{value}</p>
    </a>
  );
}
