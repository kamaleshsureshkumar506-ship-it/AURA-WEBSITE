import { Download, ShieldCheck, Smartphone } from 'lucide-react';
import { LATEST_MANIFEST, RELEASE_META } from '../data/auraData';

export function DownloadSection() {
  const hasDownloadUrl = Boolean(LATEST_MANIFEST.apkUrl.trim());

  return (
    <section id="download" className="border-b border-aura-border/60 bg-amoled py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Release Card */}
          <div className="rounded-2xl border border-aura-border bg-surface p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
              Direct Distribution
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-aura-text">
              Download AURA
            </h2>
            <p className="mt-2 text-sm text-aura-muted">
              Structured for the Phase 2 shared JSON update manifest (`versionCode`, `versionName`,
              `apkUrl`, `sha256`, `changelog`).
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-aura-border bg-amoled p-4 sm:grid-cols-4">
              <div>
                <dt className="text-xs text-aura-muted">Version</dt>
                <dd className="mt-1 font-mono text-sm font-bold text-aura-text">
                  v{LATEST_MANIFEST.versionName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-aura-muted">Version Code</dt>
                <dd className="mt-1 font-mono text-sm font-bold text-aura-text">
                  {LATEST_MANIFEST.versionCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-aura-muted">Compatibility</dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-aura-text">
                  {RELEASE_META.minAndroid}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-aura-muted">APK Size</dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-aura-muted">
                  {RELEASE_META.apkSizeLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {hasDownloadUrl ? (
                <a
                  href={LATEST_MANIFEST.apkUrl}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-aura-text transition-colors hover:bg-crimson-dim"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download APK (v{LATEST_MANIFEST.versionName})
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl border border-crimson/40 bg-crimson/15 px-6 py-3.5 text-sm font-bold text-crimson"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  APK Pending Signed Release Upload
                </button>
              )}

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-aura-muted">
                <ShieldCheck className="h-4 w-4 text-crimson" aria-hidden="true" />
                SHA-256: {LATEST_MANIFEST.sha256 || 'Published with signed APK'}
              </span>
            </div>
          </div>

          {/* Installation Instructions */}
          <div className="rounded-2xl border border-aura-border bg-surface p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-5 w-5 text-crimson" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-aura-text">Installation Instructions</h3>
            </div>
            <ol className="mt-5 space-y-3.5 text-sm text-aura-muted">
              <li className="flex gap-3">
                <span className="font-mono font-bold text-crimson">01.</span>
                <span>Download the signed AURA `.apk` file on your Android 9+ device.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-crimson">02.</span>
                <span>Verify the SHA-256 checksum against the release manifest when published.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-crimson">03.</span>
                <span>
                  Open the APK and allow <strong className="text-aura-text">Install unknown apps</strong> for your browser or file manager if prompted.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-crimson">04.</span>
                <span>Grant local audio permission to scan your music library offline.</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
