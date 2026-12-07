/**
 * Site-wide settings. Update these before going public.
 */
export const site = {
  name: "GlideTouch",
  tagline: "Trackpad for Mac",
  description:
    "Turn your iPhone or iPad into a trackpad for your Mac. Private, encrypted, and local-network only.",
  /** Public contact address shown on the Support and Privacy pages. */
  supportEmail: "glidepad.support@gmail.com",
  /** Name of the developer (person or company) responsible for the apps. */
  developer: "Carlos Orjuela",
  /** Date the privacy policy last changed (shown on the page). */
  privacyUpdated: "December 6, 2026",
  /** Year shown in the footer copyright. */
  copyrightYear: 2026,
  /** App Store link for the iOS app. Leave null until the app is live. */
  appStoreUrl: null as string | null,
  /** Download link for the notarized GlideTouch Host DMG (built by scripts/package-mac.sh).
   *  Still the pre-rename Glidepad build until a notarized GlideTouch Host is packaged. */
  macDownloadUrl: "/downloads/Glidepad-Host-1.0.dmg" as string | null,
  macVersion: "1.0" as string | null,
  requirements: {
    ios: "iOS 17 or later (iPhone and iPad)",
    mac: "macOS 14 Sonoma or later",
  },
};
