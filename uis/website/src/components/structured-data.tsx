import { clinics } from "@/lib/site-content";

const medicalOrganization = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "HealthCore",
  description:
    "Outpatient healthcare network offering primary care, specialist consultations, chronic disease management, and preventive health programmes.",
  url: "https://www.healthcore.com",
  foundingDate: "2011",
  logo: "https://www.healthcore.com/logo.png",
  availableLanguage: ["English", "Spanish"],
  areaServed: ["US", "GB"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Austin",
    addressRegion: "Texas",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-512-340-8800",
    contactType: "patient services",
    availableLanguage: ["English", "Spanish"],
  },
  sameAs: [
    "https://linkedin.com/company/healthcore",
    "https://facebook.com/healthcore",
    "https://instagram.com/healthcore",
  ],
};

const clinicEntries = clinics.map((clinic) => ({
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: clinic.name,
  telephone: clinic.phone,
  openingHours: clinic.hours,
  parentOrganization: {
    "@type": "MedicalOrganization",
    name: "HealthCore",
  },
}));

export function StructuredData() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalOrganization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicEntries) }} />
    </>
  );
}
