import { useEffect, useState } from 'react';
import { ImageIcon, Maximize2, X } from 'lucide-react';
import { SCREENSHOT_ITEMS } from '../data/auraData';
import type { ScreenshotItem } from '../types/release';

export function Screenshots() {
  const [selected, setSelected] = useState<ScreenshotItem | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="screenshots" className="border-b border-aura-border/60 bg-amoled py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">Interface</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-aura-text sm:text-4xl">
              App Screenshots
            </h2>
          </div>
          <p className="text-xs font-mono text-aura-muted">
            Captured on Android — click any screen to inspect
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SCREENSHOT_ITEMS.map((shot) => {
            const isMissing = Boolean(failedIds[shot.id]);
            return (
              <figure
                key={shot.id}
                className="group flex flex-col rounded-2xl border border-aura-border bg-surface p-4 transition-colors duration-200 hover:border-crimson/70 hover:bg-elevated"
              >
                {isMissing ? (
                  <div className="flex aspect-[9/19] w-full flex-col items-center justify-center rounded-xl border border-dashed border-aura-border bg-amoled px-6 text-center">
                    <ImageIcon className="h-9 w-9 text-aura-muted/70" aria-hidden="true" />
                    <span className="mt-3 rounded border border-crimson/40 bg-crimson/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-crimson">
                      SCREENSHOT PLACEHOLDER
                    </span>
                    <p className="mt-2 text-xs text-aura-muted">
                      Add {shot.src} to display this capture.
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelected(shot)}
                    aria-label={`Preview ${shot.title} screenshot`}
                    className="relative overflow-hidden rounded-[1.35rem] border border-aura-border bg-amoled focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      onError={() =>
                        setFailedIds((prev) => ({
                          ...prev,
                          [shot.id]: true,
                        }))
                      }
                      className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg border border-aura-border bg-amoled/85 px-2.5 py-1 font-mono text-[10px] font-medium text-aura-text opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-crimson" aria-hidden="true" />
                      Preview
                    </span>
                  </button>
                )}

                <figcaption className="mt-4">
                  <h3 className="text-sm font-semibold text-aura-text">{shot.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-aura-muted">{shot.description}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} screenshot preview`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col items-center rounded-2xl border border-aura-border bg-surface p-4 shadow-2xl"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-aura-text">{selected.title}</h3>
                <p className="text-xs text-aura-muted">{selected.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close screenshot preview"
                className="inline-flex shrink-0 items-center justify-center rounded-lg border border-aura-border bg-amoled p-2 text-aura-text transition-colors hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto rounded-xl border border-aura-border bg-amoled">
              <img
                src={selected.src}
                alt={selected.alt}
                className="block max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
