export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-amoled py-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
            <span className="text-sm font-bold tracking-[0.22em] text-aura-text">VYBRIX</span>
          </div>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-aura-muted">
            Privacy-first offline Android music player. No analytics, no telemetry, no cloud
            accounts—your audio library and listening insights stay on your device.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-xs text-aura-muted md:text-right">
          <p>
            Contact:{' '}
            <span className="font-mono text-aura-text">contact@vybrix-audio.example (placeholder)</span>
          </p>
          <p>© {year} VYBRIX Audio Project. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
