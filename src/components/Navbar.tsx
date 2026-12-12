import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Changelog', href: '#changelog' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-aura-border/80 bg-amoled/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* AURA Brand Mark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-aura-text focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-crimson/50 bg-crimson/15">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-crimson"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8" className="opacity-40" />
              <path d="M8 15V9m4 8V7m4 8v-4" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-base font-bold tracking-[0.22em] text-aura-text">AURA</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-aura-muted transition-colors hover:text-aura-text focus:outline-none focus-visible:text-crimson"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-aura-text transition-colors hover:bg-crimson-dim focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-aura-border bg-surface p-2 text-aura-text md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-aura-border bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-aura-muted hover:bg-elevated hover:text-aura-text"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-crimson px-4 py-2.5 text-sm font-semibold text-aura-text"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download AURA
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
