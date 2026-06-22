export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <p>© 2025 HealthCore. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="https://linkedin.com/company/healthcore" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">LinkedIn</a>
          <a href="https://facebook.com/healthcore" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">Facebook</a>
          <a href="https://instagram.com/healthcore" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
