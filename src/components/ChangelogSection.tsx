import { GitCommitHorizontal } from 'lucide-react';
import { VERSION_HISTORY } from '../data/auraData';

export function ChangelogSection() {
  const [latest, ...previous] = VERSION_HISTORY;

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
            Placeholder release notes — ready for GitHub Releases integration
          </p>
        </div>

        {/* Latest Release Changelog */}
        {latest && (
          <div className="mt-10 rounded-2xl border border-crimson/40 bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-crimson px-3 py-1 font-mono text-xs font-bold text-aura-text">
                  v{latest.versionName} (code {latest.versionCode})
                </span>
                <span className="font-mono text-xs text-aura-muted">{latest.releaseDate}</span>
              </div>
              {latest.isPlaceholder && (
                <span className="rounded border border-aura-border bg-amoled px-2.5 py-0.5 font-mono text-[10px] text-aura-muted">
                  PLACEHOLDER DATA
                </span>
              )}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-aura-text uppercase">
                  New Features
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-aura-muted">
                  {latest.newFeatures.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-aura-text uppercase">
                  Improvements
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-aura-muted">
                  {latest.improvements.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-aura-text uppercase">
                  Bug Fixes
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-aura-muted">
                  {latest.bugFixes.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Previous Version History */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold tracking-wider text-aura-muted uppercase">
            Previous Releases
          </h3>
          <div className="mt-4 space-y-4">
            {previous.map((rel) => (
              <div
                key={rel.versionCode}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-aura-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <GitCommitHorizontal className="mt-0.5 h-5 w-5 text-crimson" aria-hidden="true" />
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-aura-text">
                        v{rel.versionName}
                      </span>
                      <span className="font-mono text-xs text-aura-muted">
                        code {rel.versionCode} • {rel.releaseDate}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-aura-muted">
                      {rel.newFeatures[0] ?? 'Placeholder release summary'}
                    </p>
                  </div>
                </div>
                <span className="self-start rounded border border-aura-border bg-amoled px-2.5 py-1 font-mono text-[11px] text-aura-muted sm:self-center">
                  GitHub Releases Ready
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
