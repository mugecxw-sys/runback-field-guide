export function SiteFooterLinks({ className = 'mt-12 flex flex-wrap gap-5 border-t border-[var(--neutral-edge)]/10 pt-6 text-sm text-[var(--muted)]' }: { className?: string }) {
  return (
    <footer className={className}>
      <a href="/about" className="hover:text-[var(--orange-hover)]">About</a>
      <a href="/editorial" className="hover:text-[var(--orange-hover)]">Editorial policy</a>
      <a href="/contact" className="hover:text-[var(--orange-hover)]">Contact</a>
      <a href="/privacy" className="hover:text-[var(--orange-hover)]">Privacy</a>
      <a href="/terms" className="hover:text-[var(--orange-hover)]">Terms</a>
    </footer>
  );
}
