import type { Metadata } from 'next';
import Link from 'next/link';
import { GameWikiHero, GameWikiShell } from '@/components/game-wiki/game-wiki';
import { sephiriaWikiConfig } from '@/components/game-wiki/sephiria-config';
import { sephiriaCurrentGameVersion } from '@/lib/sephiria-current-version';
import { siteUrl } from '@/lib/repo-guide-pages';

const TOOL_VERSION = 'v1.2.0';
const DOWNLOAD_FILENAME = 'Sephiria-Build-Importer-v1.2.0.zip';
const DOWNLOAD_URL = `https://media.roguelikegame.org/downloads/sephiria/${DOWNLOAD_FILENAME}`;
const ZIP_SIZE_LABEL = '650 KB (ZIP)';
const ZIP_SHA256 = '8e6e990bb842f5711cd90f9a8fcde34e5737f62591fd1082aed8ad6fcb64d08f';

const canonical = `${siteUrl}/games/sephiria/tools/build-importer`;
const description =
  'Single-player Windows sandbox utility for Sephiria 1.1.4: import RUNBACK Bag & Tablet Planner layouts directly in-game, test weapon evolution routes, and toggle God Mode or Infinite MP with built-in BepInEx 5.';

export const metadata: Metadata = {
  title: 'Sephiria Build Importer & Sandbox Tool | RUNBACK',
  description,
  alternates: { canonical },
  openGraph: {
    title: 'Sephiria Build Importer & Sandbox Tool | RUNBACK',
    description,
    type: 'website',
    url: canonical,
    siteName: 'RUNBACK',
  },
};

const specs = [
  ['Tool Version', TOOL_VERSION],
  ['Verified Patch', `Sephiria ${sephiriaCurrentGameVersion}`],
  ['Platform', 'Windows x64 (Steam)'],
  ['Game Mode', 'Single-Player Only'],
  ['Mod Loader', 'BepInEx 5.4.23.5 x64 Built-In'],
  ['Package Size', ZIP_SIZE_LABEL],
];

const features = [
  {
    title: 'Bag Planner Layout Import',
    body: 'Paste any RUNBACK Bag & Tablet Planner Share Layout URL or raw code to spawn Artifacts and Tablets directly into your active run at their exact coordinates and rotations. Optional auto-expand unlocks up to 42 slots when your current bag is smaller.',
  },
  {
    title: 'Weapon & Evolution Route Selector',
    body: 'Choose from all 6 base weapons and their Tier 1 / Tier 2 upgrades (192 weapons in English & Chinese) and equip them mid-run. Your currently worn costume and skin are always preserved.',
  },
  {
    title: 'Single-Player Sandbox Toggles',
    body: 'Press Num 1 for God Mode (blocks enemy, system, and falling damage plus instant-death triggers) and Num 2 for Infinite MP (refills MP right after use while preserving MP-spend artifact triggers).',
  },
  {
    title: 'Single-File Setup + EN/CN UI',
    body: 'BepInEx 5.4.23.5 x64 and the local plugin are bundled inside a single executable—no manual mod loader downloads or loose folders beside the program. Defaults to English with one-click English/Chinese switching.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Download & Extract',
    body: 'Download the ZIP archive above and extract SephiriaTrainer.exe anywhere on your PC. Close Sephiria if it is currently open.',
  },
  {
    step: '02',
    title: 'One-Click Install (Built-In BepInEx 5)',
    body: 'Launch SephiriaTrainer.exe. It automatically detects your Steam Sephiria folder (or click [...] to pick the folder containing Sephiria.exe), then click Install. If BepInEx 5 is not yet present, it deploys BepInEx 5.4.23.5 x64 and the local plugin without overwriting existing mods.',
  },
  {
    step: '03',
    title: 'Enter a Single-Player Run & Import',
    body: 'Start Sephiria and enter a single-player dungeon run. Once the top-right status badge switches to Connected · Run, use Num 1 / Num 2, equip any weapon route, or click Open Build Importer to paste a Share Layout link from the Bag & Tablet Planner.',
  },
];

export default function SephiriaBuildImporterPage() {
  return (
    <GameWikiShell
      config={{ ...sephiriaWikiConfig, version: `Tool ${TOOL_VERSION} · Patch ${sephiriaCurrentGameVersion}` }}
      activeHref="/games/sephiria/tools/build-importer"
    >
      <GameWikiHero
        eyebrow={`SEPHIRIA TOOL · PATCH ${sephiriaCurrentGameVersion}`}
        title="Sephiria Build Importer & Sandbox Tool"
        description="Single-player Windows testing utility for importing RUNBACK Bag & Tablet Planner layouts into Sephiria, switching weapon evolution routes, and toggling God Mode or Infinite MP."
        version={`${TOOL_VERSION} · Built-in BepInEx 5`}
        gameHref={sephiriaWikiConfig.hubHref}
      />

      <div className="mt-6 space-y-5">
        {/* Download & Release Metadata */}
        <section className="border border-[var(--gold-border)]/30 bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold-label)]">
                Direct Download · Cloudflare R2 CDN
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-[var(--heading)]">
                {DOWNLOAD_FILENAME}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--secondary)]">
                Standalone single-file Windows utility with official BepInEx 5.4.23.5 x64 embedded. No manual mod
                loader setup is required, and no extra folders are created beside the executable.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={DOWNLOAD_URL}
                download={DOWNLOAD_FILENAME}
                className="inline-flex min-h-11 items-center border border-[var(--orange-text)] bg-[var(--orange)]/15 px-5 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--orange)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--orange-text)]"
              >
                Download {TOOL_VERSION} ({ZIP_SIZE_LABEL})
              </a>
              <Link
                href="/games/sephiria/tools/bag-planner"
                className="inline-flex min-h-11 items-center border border-[var(--gold-border)]/35 bg-[var(--surface-inset)] px-4 text-sm font-semibold text-[var(--secondary)] transition-colors hover:text-[var(--heading)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--orange-text)]"
              >
                Open Bag &amp; Tablet Planner →
              </Link>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-px border border-[var(--gold-border)]/20 bg-[var(--gold-border)]/20 sm:grid-cols-3 lg:grid-cols-6">
            {specs.map(([label, value]) => (
              <div key={label} className="bg-[var(--surface-inset)] px-3 py-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--gold-label)]">{label}</dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-[var(--heading)]">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 border border-[var(--gold-border)]/20 bg-[var(--wiki-page-bg)] p-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--gold-label)]">
              SHA-256 Checksum ({DOWNLOAD_FILENAME})
            </p>
            <code className="mt-1.5 block break-all font-mono text-xs text-[var(--heading)]">{ZIP_SHA256}</code>
            <p className="mt-2 text-xs text-[var(--muted)]">
              Verify in Windows PowerShell:{' '}
              <code className="font-mono text-[var(--secondary)]">
                Get-FileHash .\{DOWNLOAD_FILENAME} -Algorithm SHA256
              </code>
            </p>
          </div>
        </section>

        {/* Capabilities */}
        <section className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5">
          <h2 className="font-serif text-lg font-semibold text-[var(--heading)]">What It Includes</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {features.map((item) => (
              <article
                key={item.title}
                className="border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--heading)]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-[var(--secondary)]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Quick Start */}
        <section className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5">
          <h2 className="font-serif text-lg font-semibold text-[var(--heading)]">Quick Start</h2>
          <ol className="mt-4 space-y-3">
            {steps.map((item) => (
              <li
                key={item.step}
                className="flex gap-3 border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] p-4"
              >
                <span className="shrink-0 font-mono text-sm font-bold text-[var(--orange-text)]">{item.step}</span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--heading)]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[var(--secondary)]">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Important Notes & Hotkeys */}
        <section className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5">
          <h2 className="font-serif text-lg font-semibold text-[var(--heading)]">Important Notes &amp; Scope</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-6 text-[var(--secondary)]">
            <li>
              <strong className="text-[var(--heading)]">Single-player only:</strong> All toggles and import actions are
              blocked in multiplayer sessions and non-host clients.
            </li>
            <li>
              <strong className="text-[var(--heading)]">Main bag replacement:</strong> Importing a Bag Planner layout
              clears and replaces your current run&apos;s main backpack Artifacts and Tablets, while preserving your
              costume, potion belt, and sidebag. Consumables and non-core items in planner layouts are skipped
              automatically.
            </li>
            <li>
              <strong className="text-[var(--heading)]">Auto-expand up to 42 slots:</strong> If your imported build
              uses more slots than your current run has unlocked, leaving <em>Auto-expand bag capacity</em> checked will
              expand your run&apos;s inventory automatically. Uncheck it if you prefer the tool to block oversized
              imports.
            </li>
            <li>
              <strong className="text-[var(--heading)]">Avoid conflicting plugins:</strong> If you previously installed
              another God Mode plugin (such as <code className="font-mono">SephiriaQuickClearTrainer</code>), disable
              it before using this tool so Harmony damage hooks do not conflict.
            </li>
            <li>
              <strong className="text-[var(--heading)]">Safe uninstall:</strong> Close Sephiria and click{' '}
              <strong className="text-[var(--heading)]">Remove</strong> in the top bar. This removes only the RUNBACK
              plugin DLL without deleting other BepInEx mods.
            </li>
          </ul>
        </section>

        {/* SmartScreen, Licensing & Support */}
        <section className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5">
          <h2 className="font-serif text-lg font-semibold text-[var(--heading)]">
            Windows SmartScreen, Attribution &amp; Support
          </h2>
          <div className="mt-3 space-y-3 text-xs leading-6 text-[var(--secondary)]">
            <p>
              <strong className="text-[var(--heading)]">Windows SmartScreen notice:</strong> Because this is an
              independent, unsigned Windows executable, Windows Defender SmartScreen or your browser may display an
              unrecognized app warning on first launch. Always verify the SHA-256 checksum above before clicking{' '}
              <em>More info → Run anyway</em>.
            </p>
            <p>
              <strong className="text-[var(--heading)]">Third-party licensing:</strong> This utility bundles unmodified
              BepInEx 5.4.23.5 x64 runtime binaries distributed under the GNU LGPL-2.1 license.
            </p>
            <p>
              <strong className="text-[var(--heading)]">Broken after a Sephiria update?</strong> Game patches that
              refactor combat or inventory internals can temporarily break Harmony hooks. If the tool stops connecting
              or you find a bug, report your Sephiria patch number via our{' '}
              <Link
                href="/contact"
                className="font-semibold text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--heading)]"
              >
                Contact page
              </Link>{' '}
              (<a
                href="mailto:contact@roguelikegame.org"
                className="font-mono text-[var(--orange-text)] underline underline-offset-4 hover:text-[var(--heading)]"
              >
                contact@roguelikegame.org
              </a>
              ).
            </p>
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}
