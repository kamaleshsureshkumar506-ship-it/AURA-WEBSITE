/**
 * Shared JSON update manifest consumed by both the AURA website and future Android updater.
 */
export interface UpdateManifest {
  packageName: string;
  versionCode: number;
  versionName: string;
  minimumSdk: number;
  apkUrl: string;
  sha256: string;
  fileSize: number;
  releaseDate: string;
  changelog: string[];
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
