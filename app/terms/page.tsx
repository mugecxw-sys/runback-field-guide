import type { Metadata } from 'next';
import { SiteFooterLinks } from '@/components/site-footer-links';

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Use & Disclaimer | RUNBACK',
  description:
    'Terms of use, fan-site intellectual property notice, and gameplay accuracy disclaimer for RUNBACK.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--page-bg)] px-5 py-10 text-[var(--page-text)] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--orange-text)]"
        >
          ← RUNBACK
        </a>
        <p className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-[var(--quiet)]">
          Terms of Use
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em]">
          Terms of use and fan-content disclaimer.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
          By accessing or using RUNBACK (roguelikegame.org), you agree to the
          terms below. These terms keep expectations clear around how our
          roguelike guides, databases, and interactive planners work.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[var(--text-soft)]">
          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              1. Independent fan-made resource
            </h2>
            <p className="mt-2">
              RUNBACK is an independent, fan-operated game guide and wiki
              website. Unless explicitly stated otherwise, RUNBACK is not
              affiliated with, endorsed by, sponsored by, or officially
              connected to the developers or publishers of any game covered on
              this site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              2. Intellectual property and game assets
            </h2>
            <p className="mt-2">
              All game titles, character and item names, icons, screenshots,
              and related trademarks remain the property of their respective
              developers and publishers, and are used on RUNBACK strictly for
              commentary, educational analysis, identification, and player
              reference.
            </p>
            <p className="mt-2">
              Original written guides, editorial organization, custom build
              testing notes, and planner code created for RUNBACK may not be
              republished or scraped wholesale as your own work without
              permission. You are always welcome to link to any RUNBACK page or
              share planner URLs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              3. Accuracy and version changes
            </h2>
            <p className="mt-2">
              Roguelike and Early Access games change frequently across patches.
              While we label tested game versions and cite patch notes where
              possible, all guides, database tables, and build calculators on
              RUNBACK are provided &ldquo;as is&rdquo; for informational
              purposes without warranties of completeness or fitness for a
              particular purpose. Always treat the live game client as the final
              authority.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              4. Acceptable use
            </h2>
            <p className="mt-2">
              You agree not to misuse the website, interfere with its hosting
              infrastructure, attempt unauthorized access, or run abusive
              automated scraping that degrades availability for other readers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              5. External links and copyright inquiries
            </h2>
            <p className="mt-2">
              RUNBACK links to third-party websites such as Steam patch notes,
              developer blogs, and community wikis for verification. We are not
              responsible for the content or practices of external websites.
            </p>
            <p className="mt-2">
              If you are a rights holder with a copyright or asset concern, or a
              reader reporting an error, please reach us at{' '}
              <a
                href="mailto:contact@roguelikegame.org"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                contact@roguelikegame.org
              </a>{' '}
              or visit our{' '}
              <a
                href="/contact"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                Contact page
              </a>
              .
            </p>
            <p className="mt-3 text-xs text-[var(--quiet)]">
              Last updated: November 2026
            </p>
          </section>
        </div>

        <SiteFooterLinks className="mt-12 flex flex-wrap gap-5 border-t border-[var(--neutral-edge)]/[0.08] pt-6 text-xs text-[var(--quiet)]" />
      </div>
    </main>
  );
}
