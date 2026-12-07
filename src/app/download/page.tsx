import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButtons } from "@/components/DownloadButtons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download",
  description: "Download GlideTouch for iPhone and iPad, and the free GlideTouch Host app for Mac.",
};

export default function DownloadPage() {
  const iosReady = Boolean(site.appStoreUrl);
  return (
    <article className="prose-page mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Download GlideTouch</h1>
      <p className="mt-4">
        GlideTouch has two parts: the <strong>GlideTouch</strong> app on your iPhone or iPad, and the free{" "}
        <strong>GlideTouch Host</strong> menu bar app on your Mac. You need both.
      </p>
      {!iosReady && (
        <p className="mt-4 rounded-lg border border-brand/30 bg-brand/5 px-4 py-3">
          GlideTouch Host for Mac is available now. The iPhone and iPad app is coming soon to the App Store.
        </p>
      )}
      <div className="mt-8">
        <DownloadButtons />
      </div>

      <h2>GlideTouch Host for Mac</h2>
      <ul>
        <li>{site.requirements.mac}, Apple silicon or Intel.</li>
        <li>Signed with an Apple Developer ID and notarized by Apple.</li>
        <li>Open the downloaded DMG and drag GlideTouch Host into your Applications folder.</li>
        <li>
          After installing, open it from Applications and allow Accessibility access when asked. See{" "}
          <Link href="/support">Support</Link> for step-by-step setup.
        </li>
      </ul>

      <h2>GlideTouch for iPhone and iPad</h2>
      <ul>
        <li>{site.requirements.ios}.</li>
        <li>Allow Local Network access when asked so GlideTouch can find your Mac.</li>
      </ul>
    </article>
  );
}
