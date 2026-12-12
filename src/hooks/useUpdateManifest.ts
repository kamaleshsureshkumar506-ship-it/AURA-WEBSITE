import { useCallback, useEffect, useState } from 'react';
import type { UpdateManifest } from '../types/release';

export type ManifestStatus = 'loading' | 'ready' | 'error';

export interface UseUpdateManifestResult {
  status: ManifestStatus;
  manifest: UpdateManifest | null;
  error: string | null;
  retry: () => void;
}

function isValidManifest(data: unknown): data is UpdateManifest {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.packageName === 'string' &&
    obj.packageName.length > 0 &&
    typeof obj.versionCode === 'number' &&
    Number.isFinite(obj.versionCode) &&
    typeof obj.versionName === 'string' &&
    obj.versionName.length > 0 &&
    typeof obj.minimumSdk === 'number' &&
    typeof obj.apkUrl === 'string' &&
    typeof obj.sha256 === 'string' &&
    typeof obj.fileSize === 'number' &&
    typeof obj.releaseDate === 'string' &&
    Array.isArray(obj.changelog)
  );
}

export function useUpdateManifest(url = '/updates/update.json'): UseUpdateManifestResult {
  const [status, setStatus] = useState<ManifestStatus>('loading');
  const [manifest, setManifest] = useState<UpdateManifest | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError(null);

    fetch(url, { cache: 'no-store', signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Manifest request failed (HTTP ${res.status})`);
        }
        return res.json();
      })
      .then((json: unknown) => {
        if (!isValidManifest(json)) {
          throw new Error('Invalid update manifest structure.');
        }
        setManifest(json);
        setStatus('ready');
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const msg = err instanceof Error ? err.message : 'Unable to load update manifest.';
        setManifest(null);
        setError(msg);
        setStatus('error');
      });

    return () => controller.abort();
  }, [url, attempt]);

  return { status, manifest, error, retry };
}
