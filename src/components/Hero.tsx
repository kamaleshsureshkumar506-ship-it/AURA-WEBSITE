import { ArrowDownToLine, Disc3, Headphones, Pause, SkipBack, SkipForward, Sliders } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-aura-border/60 bg-amoled py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-crimson/35 bg-crimson/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-crimson uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            Offline Hi-Fi Android Player
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-aura-text sm:text-5xl lg:text-6xl">
            Your Sound. Your Space.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-aura-muted sm:text-lg">
            VYBRIX is built for listeners who own their music. Experience bit-accurate local playback,
            32-bit float DSP, 10-band equalization, spatial soundscapes, and 100% offline intelligence
            with zero accounts, ads, or cloud tracking.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#download"
              className="inline-flex items-center gap-2.5 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-aura-text transition-colors hover:bg-crimson-dim focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              Download VYBRIX
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-aura-border bg-surface px-6 py-3.5 text-sm font-semibold text-aura-text transition-colors hover:border-crimson/50 hover:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              Explore Features
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-aura-border/80 pt-6">
            <div>
              <dt className="text-xs font-medium text-aura-muted">Audio Pipeline</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-aura-text">32-bit Float</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-aura-muted">Network Usage</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-aura-text">0% Offline</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-aura-muted">Compatibility</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-aura-text">Android 9+</dd>
            </div>
          </dl>
        </div>

        {/* Right Android Phone Mockup */}
        <div className="flex justify-center lg:col-span-5">
          <div
            aria-label="VYBRIX Android player interface preview"
            className="w-full max-w-[300px] rounded-[2.4rem] border border-aura-border bg-surface p-3 shadow-2xl"
          >
            <div className="rounded-[1.9rem] border border-aura-border/80 bg-amoled p-4">
              {/* Status / Notch */}
              <div className="mb-4 flex items-center justify-between text-[11px] font-mono text-aura-muted">
                <span>VYBRIX HI-FI</span>
                <span className="rounded bg-crimson/15 px-2 py-0.5 text-[10px] font-semibold text-crimson">
                  FLAC • 32-BIT
                </span>
              </div>

              {/* Artwork Box */}
              <div className="relative flex aspect-square w-full flex-col items-center justify-center rounded-2xl border border-aura-border bg-elevated">
                <Disc3 className="h-16 w-16 text-crimson/85" aria-hidden="true" />
                <div className="mt-4 flex h-5 items-end gap-1" aria-hidden="true">
                  {[0.4, 0.85, 0.6, 1, 0.5, 0.9, 0.45].map((h, i) => (
                    <span
                      key={i}
                      style={{
                        height: `${Math.round(h * 18)}px`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                      className="w-1 rounded-full bg-crimson animate-eq-bar"
                    />
                  ))}
                </div>
              </div>

              {/* Track Info */}
              <div className="mt-4">
                <p className="truncate text-sm font-bold text-aura-text">Midnight Resonance</p>
                <p className="truncate text-xs text-aura-muted">Local FLAC • Studio Master</p>
              </div>

              {/* Progress */}
              <div className="mt-4">
                <div className="h-1 w-full overflow-hidden rounded-full bg-elevated">
                  <div className="h-full w-3/5 rounded-full bg-crimson" />
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-aura-muted">
                  <span>02:14</span>
                  <span>03:48</span>
                </div>
              </div>

              {/* Transport */}
              <div className="mt-4 flex items-center justify-between px-2">
                <Headphones className="h-4 w-4 text-aura-muted" aria-hidden="true" />
                <SkipBack className="h-4 w-4 text-aura-text" aria-hidden="true" />
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crimson text-aura-text">
                  <Pause className="h-4 w-4" aria-hidden="true" />
                </span>
                <SkipForward className="h-4 w-4 text-aura-text" aria-hidden="true" />
                <Sliders className="h-4 w-4 text-crimson" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
