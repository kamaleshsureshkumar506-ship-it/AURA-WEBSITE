/**
 * Phase 2 shared JSON update manifest contract.
 * Compatible with future GitHub Releases / static JSON endpoint integration.
 */
export interface UpdateManifest {
  versionCode: number;
  versionName: string;
  apkUrl: string;
  sha256: string;
  changelog: string[];
}

export interface ReleaseHistoryEntry {
  versionCode: number;
  versionName: string;
  releaseDate: string;
  isPlaceholder: boolean;
  newFeatures: string[];
  improvements: string[];
  bugFixes: string[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface ScreenshotItem {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}
