# AURA Official Download Website (Phase 1)

Separate React + Vite + TypeScript + Tailwind CSS website for **AURA**, an offline Hi-Fi Android music player.

## Local Development

```powershell
cd C:\dev\AURA-WEBSITE
npm install
npm run dev
```

## Type Check & Production Build

```powershell
npm run typecheck
npm run build
```

## Phase 2 Update Manifest Compatibility

`src/types/release.ts` defines the `UpdateManifest` contract:

```json
{
  "versionCode": 4,
  "versionName": "1.3",
  "apkUrl": "",
  "sha256": "",
  "changelog": []
}
```

Optional environment variable (for Phase 2):
* `VITE_UPDATE_MANIFEST_URL` — URL to fetch the shared JSON update manifest.

## Deploying to Vercel

1. Push `C:\dev\AURA-WEBSITE` to its own Git repository (separate from the Android repo `C:\dev\AUREON`).
2. In the Vercel dashboard, click **Add New → Project** and import the website repository.
3. Verify settings (auto-detected via `vercel.json`):
   * **Framework Preset:** Vite
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Click **Deploy**. (Do not overwrite any existing Vercel project.)
