import { AlertCircle, Download, Loader2, RefreshCw, ShieldCheck, Smartphone } from 'lucide-react';
import type { UseUpdateManifestResult } from '../hooks/useUpdateManifest';

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Pending';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
}

function formatSdkLabel(minSdk: number): string {
  return minSdk === 28 ? 'Android 9+ (API 28+)' : `API ${minSdk}+`;
}

interface DownloadSectionProps {
  manifestState: UseUpdateManifestResult;
}

export function DownloadSection({ manifestState }: DownloadSectionProps) {
  const { status, manifest, error, retry } = manifestState;
  const hasDownloadUrl = Boolean(manifest?.apkUrl && manifest.apkUrl.trim().startsWith('https://'));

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
              Download VYBRIX
            </h2>
            <p className="mt-2 text-sm text-aura-muted">
              Reads live release metadata from <code className="font-mono text-aura-text">/updates/update.json</code>.
            </p>

            {status === 'loading' && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-aura-border bg-amoled p-5 text-sm text-aura-muted">
                <Loader2 className="h-4 w-4 animate-spin text-crimson" aria-hidden="true" />
                <span>Loading latest release metadata...</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-6 rounded-xl border border-crimson/50 bg-crimson/10 p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-aura-text">
                      Could not load update manifest
                    </p>
                    <p className="mt-1 text-xs text-aura-muted">{error}</p>
                    <button
                      type="button"
                      onClick={retry}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-crimson/50 bg-amoled px-3 py-1.5 text-xs font-semibold text-aura-text hover:border-crimson"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                      Retry
                    </button>
                  </div>
                </div>
              </div>
            )}

            {status === 'ready' && manifest && (
              <>
                <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-aura-border bg-amoled p-4 sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-aura-muted">Latest Version</dt>
                    <dd className="mt-1 font-mono text-sm font-bold text-aura-text">
                      v{manifest.versionName} ({manifest.versionCode})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-aura-muted">Compatibility</dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-aura-text">
                      {formatSdkLabel(manifest.minimumSdk)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-aura-muted">APK Size</dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-aura-text">
                      {formatBytes(manifest.fileSize)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-aura-muted">Release Date</dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-aura-muted">
                      {manifest.releaseDate || 'Pending publish'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {hasDownloadUrl ? (
                    <a
                      href={manifest.apkUrl}
                      className="inline-flex items-center gap-2.5 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-aura-text transition-colors hover:bg-crimson-dim focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download VYBRIX v{manifest.versionName}
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl border border-crimson/40 bg-crimson/15 px-6 py-3.5 text-sm font-bold text-crimson"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      APK Pending GitHub Release Upload
                    </button>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-lg border border-aura-border bg-amoled px-3 py-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                  <p className="break-all font-mono text-[11px] text-aura-muted">
                    <span className="text-aura-text">SHA-256:</span> {manifest.sha256}
                  </p>
                </div>
              </>
            )}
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
                <span>Download the signed VYBRIX `.apk` file on your Android 9+ device.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-crimson">02.</span>
                <span>Verify the SHA-256 checksum matches the manifest above.</span>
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
