# glide-web

Website for **Glide** (iPhone/iPad trackpad for Mac) and **Glide Host** (the Mac companion app): home, download, support and privacy policy pages. These are the Support URL and Privacy Policy URL used in App Store Connect.

Built with Next.js (App Router) and Tailwind CSS, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Update before launch

Everything that changes at launch lives in [`src/lib/site.ts`](src/lib/site.ts):

- `supportEmail`, `developer`: contact address and developer name shown on the site
- `appStoreUrl`: App Store link once Glide is live
- `macDownloadUrl`, `macVersion`: notarized Glide Host DMG (e.g. a GitHub Release asset)
- `privacyUpdated`: bump whenever the privacy policy changes

## Pages

| Path | Purpose |
|---|---|
| `/` | Product page |
| `/download` | iOS + Mac downloads (shows "coming soon" until links are set) |
| `/support` | Setup + FAQ. Use as the App Store **Support URL** |
| `/privacy` | Privacy policy. Use as the App Store **Privacy Policy URL** |
