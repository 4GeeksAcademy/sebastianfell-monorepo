export default function ApplicationPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col gap-6 px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Patient inquiry</p>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Request an appointment</h1>
      <p className="max-w-2xl text-slate-600">
        This route is ready to host the patient inquiry form in the next step. It is already connected from the
        public landing page CTA.
      </p>
      <a href="/" className="w-fit rounded-full border border-[var(--line)] px-5 py-2 text-sm font-semibold text-slate-700">
        Back to home
      </a>
    </main>
  );
}
