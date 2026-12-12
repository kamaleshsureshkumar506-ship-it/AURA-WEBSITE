import { GitCommitHorizontal } from 'lucide-react';
import type { UseUpdateManifestResult } from '../hooks/useUpdateManifest';

interface ChangelogSectionProps {
  manifestState: UseUpdateManifestResult;
}

export function ChangelogSection({ manifestState }: ChangelogSectionProps) {
  const { status, manifest } = manifestState;

  return (
    <section id="changelog" className="border-b border-aura-border/60 bg-amoled py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">Releases</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-aura-text sm:text-4xl">
              Changelog & Version History
            </h2>
          </div>
          <p className="font-mono text-xs text-aura-muted">
            Synchronized with /updates/update.json
          </p>
        </div>

        {/* Latest Release Changelog */}
        <div className="mt-10 rounded-2xl border border-crimson/40 bg-surface p-6 sm:p-8">
          {status === 'ready' && manifest ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-crimson px-3 py-1 font-mono text-xs font-bold text-aura-text">
                    v{manifest.versionName} (code {manifest.versionCode})
                  </span>
                  <span className="font-mono text-xs text-aura-muted">
                    {manifest.releaseDate || 'Pending GitHub Release date'}
                  </span>
                </div>
                <span className="rounded border border-aura-border bg-amoled px-2.5 py-0.5 font-mono text-[10px] text-aura-muted">
                  {manifest.packageName}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-bold tracking-wider text-aura-text uppercase">
                  Release Notes
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-aura-muted">
                  {manifest.changelog.map((entry, idx) => (
                    <li key={idx}>• {entry}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <p className="text-sm text-aura-muted">
              {status === 'loading'
                ? 'Loading release notes...'
                : 'Release notes unavailable until /updates/update.json is reachable.'}
            </p>
          )}
        </div>

        {/* Future GitHub Releases History Container (no fabricated prior versions) */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold tracking-wider text-aura-muted uppercase">
            Previous Releases
          </h3>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-aura-border bg-surface p-5">
            <GitCommitHorizontal className="h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
            <p className="text-sm text-aura-muted">
              No previous public releases published yet. Future releases will appear here from
              GitHub Releases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
