import type { Metadata } from 'next';
import { SiteFooterLinks } from '@/components/site-footer-links';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Policy | RUNBACK',
  description:
    'Privacy policy for RUNBACK, covering analytics, Google AdSense advertising cookies, browser preferences, and visitor choices.',
};

export default function PrivacyPage() {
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
          Privacy Policy
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em]">
          How RUNBACK handles data, cookies, and advertising.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
          RUNBACK (roguelikegame.org) is an independent roguelike guide and
          reference library. This policy explains what information is collected
          when you browse the site, how cookies and third-party services are
          used, and how you can manage your choices.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[var(--text-soft)]">
          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              Information you provide directly
            </h2>
            <p className="mt-2">
              RUNBACK does not require user registration, accounts, or public
              profiles to read guides or use interactive planners. If you email
              us at{' '}
              <a
                href="mailto:contact@roguelikegame.org"
                className="text-[var(--orange-text)] hover:text-[var(--text-white)]"
              >
                contact@roguelikegame.org
              </a>
              , we only use your email address and message content to read and
              respond to your inquiry or guide correction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              Advertising and Google AdSense cookies
            </h2>
            <p className="mt-2">
              RUNBACK uses Google AdSense to support maintaining the site.
              Third-party vendors, including Google, use cookies, web beacons,
              or similar technologies to serve ads based on a visitor&apos;s
              prior visits to this website or other websites on the internet.
            </p>
            <p className="mt-2">
              Google&apos;s use of advertising cookies enables it and its
              partners to serve ads to visitors based on their visit to RUNBACK
              and/or other sites on the internet. Visitors may opt out of
              personalized advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                Google Ads Settings
              </a>
              . You can also opt out of a third-party vendor&apos;s use of
              cookies for personalized advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                www.aboutads.info/choices
              </a>
              .
            </p>
            <p className="mt-2">
              To learn more about how Google processes information from sites
              that use its services, see{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                How Google uses information from sites or apps that use our
                services
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              EEA, UK, and Switzerland consent
            </h2>
            <p className="mt-2">
              Where required by applicable law (including in the European
              Economic Area, the United Kingdom, and Switzerland), visitors are
              presented with consent choices regarding cookies and personalized
              or non-personalized advertising through Google&apos;s consent
              management tools, and may review or withdraw consent at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              Analytics and local browser storage
            </h2>
            <p className="mt-2">
              RUNBACK uses Google Analytics 4 (GA4) and Cloudflare Web Analytics
              to understand traffic and page performance. Google Analytics 4
              uses cookies to measure page visits, browser types, and general
              device categories; see{' '}
              <a
                href="https://developers.google.com/tag-platform/security/concepts/cookies"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                Google Analytics cookie documentation
              </a>
              . Cloudflare Web Analytics measures aggregate performance without
              client-side tracking cookies; see{' '}
              <a
                href="https://developers.cloudflare.com/web-analytics/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                Cloudflare Web Analytics documentation
              </a>
              .
            </p>
            <p className="mt-2">
              Your browser also stores purely functional local preferences on
              your device—such as your light/dark display theme
              (<code>runback-theme</code>) or planner state in the URL/session—without
              transmitting a personal profile to RUNBACK.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              External links, embeds, and hosting
            </h2>
            <p className="mt-2">
              Guides link to official Steam announcements, patch notes, and
              credited community resources, and select guides embed videos via
              YouTube&apos;s privacy-enhanced mode (
              <code>youtube-nocookie.com</code>). Visiting external links or
              playing third-party embeds is subject to those providers&apos; own
              privacy policies.
            </p>
            <p className="mt-2">
              RUNBACK and its media assets are delivered through Cloudflare,
              which processes standard technical request data (such as IP
              address and user-agent headers) necessary to route traffic, cache
              assets, and protect the site against abuse.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[var(--text-white)]">
              Updates and contact
            </h2>
            <p className="mt-2">
              When RUNBACK introduces new features or updates its analytics or
              advertising integrations, this page will be revised accordingly.
              Questions about privacy on RUNBACK can be sent to{' '}
              <a
                href="mailto:contact@roguelikegame.org"
                className="text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--text-white)]"
              >
                contact@roguelikegame.org
              </a>
              .
            </p>
            <p className="mt-3 text-xs text-[var(--quiet)]">
              Last reviewed: November 2026
            </p>
          </section>
        </div>

        <SiteFooterLinks className="mt-12 flex flex-wrap gap-5 border-t border-[var(--neutral-edge)]/[0.08] pt-6 text-xs text-[var(--quiet)]" />
      </div>
    </main>
  );
}
