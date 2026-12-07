# glide-web

Website for **GlideTouch** (iPhone/iPad trackpad for Mac) and **GlideTouch Host** (the Mac companion app): home, download, support and privacy policy pages. These are the Support URL and Privacy Policy URL used in App Store Connect.

Built with Next.js (App Router) and Tailwind CSS, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Update before launch

Everything that changes at launch lives in [`src/lib/site.ts`](src/lib/site.ts):

- `supportEmail`, `developer`: contact address and developer name shown on the site
- `appStoreUrl`: App Store link once GlideTouch is live
- `macDownloadUrl`, `macVersion`: notarized GlideTouch Host DMG (e.g. a GitHub Release asset)
- `privacyUpdated`: bump whenever the privacy policy changes

## Pages

| Path | Purpose |
|---|---|
| `/` | Product page |
| `/download` | iOS + Mac downloads (shows "coming soon" until links are set) |
| `/support` | Setup + FAQ. Use as the App Store **Support URL** |
| `/privacy` | Privacy policy. Use as the App Store **Privacy Policy URL** |

## How-to video

The "See how it works" video on the home page is made with [Remotion](https://www.remotion.dev) in [`video/`](video/) (its own package, kept out of the Next.js build). The scene-by-scene script is in [`video/SCRIPT.md`](video/SCRIPT.md).

```bash
cd video
npm install
npm run studio   # preview and tweak in the browser
npm run render   # writes public/videos/how-to-use-glidetouch.mp4
npm run poster   # writes public/videos/how-to-use-glidetouch-poster.jpg
```
