import {
  Bluetooth,
  Clock3,
  Cpu,
  FolderOpen,
  HardDrive,
  ListMusic,
  SlidersHorizontal,
  Waves,
} from 'lucide-react';
import { AURA_FEATURES } from '../data/auraData';

const FEATURE_ICONS: Record<string, typeof HardDrive> = {
  'offline-playback': HardDrive,
  'premium-audio': Waves,
  'library-management': FolderOpen,
  'playlists-queue': ListMusic,
  equalizer: SlidersHorizontal,
  'listening-history': Clock3,
  'bluetooth-controls': Bluetooth,
  'offline-ai': Cpu,
};

export function Features() {
  return (
    <section id="features" className="border-b border-aura-border/60 bg-amoled py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">Capabilities</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-aura-text sm:text-4xl">
            Engineered for local Hi-Fi listening.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-aura-muted sm:text-base">
            Every feature runs natively on your Android device—built on AndroidX Media3, real-time
            float audio processing, and offline intelligence.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AURA_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] ?? HardDrive;
            return (
              <article
                key={feature.id}
                className="group flex flex-col justify-between rounded-2xl border border-aura-border bg-surface p-5 transition-colors hover:border-crimson/55 hover:bg-elevated"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-aura-border bg-amoled text-crimson">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-aura-border bg-amoled px-2 py-0.5 font-mono text-[10px] font-medium text-aura-muted">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-aura-text">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-aura-muted">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
