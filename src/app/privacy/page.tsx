import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How GlideTouch and GlideTouch Host handle your data: nothing is collected.",
};

export default function PrivacyPage() {
  return (
    <article className="prose-page mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm">Last updated: {site.privacyUpdated}</p>

      <p className="mt-8">
        This policy covers <strong>GlideTouch</strong> for iPhone and iPad and <strong>GlideTouch Host</strong> for Mac
        (together, &ldquo;the apps&rdquo;), provided by {site.developer} (&ldquo;we&rdquo;). The short version:{" "}
        <strong>we don&apos;t collect any of your data.</strong> The apps talk only to each other, on your own local
        network.
      </p>

      <h2>Data we collect</h2>
      <p>
        None. The apps have no accounts, no analytics, no advertising, no crash-reporting services and no third-party
        SDKs. Nothing is sent to us or to any third party, and we have no servers that receive data from the apps.
      </p>

      <h2>Data that stays on your devices</h2>
      <p>To work, the apps store and exchange a small amount of information, only between your own devices:</p>
      <ul>
        <li>
          <strong>Pointer input.</strong> Movements, clicks and scrolls you make in GlideTouch are sent to the Mac you paired
          with, over an encrypted connection on your local network. They are not stored.
        </li>
        <li>
          <strong>Device name and identifier.</strong> When you pair, GlideTouch sends your device&apos;s name and a random
          identifier created by the app to your Mac, so GlideTouch Host can list and revoke paired devices. Your Mac&apos;s
          name and a random identifier are shared with your phone in the same way.
        </li>
        <li>
          <strong>Pairing keys.</strong> Pairing creates encryption keys that are stored in the Keychain on each device.
        </li>
        <li>
          <strong>Settings.</strong> Preferences such as pointer speed and haptics are stored on the device where you
          set them.
        </li>
      </ul>
      <p>
        You can remove this information at any time: forget a Mac in GlideTouch, revoke a device in GlideTouch Host, or delete
        the apps.
      </p>

      <h2>Permissions</h2>
      <ul>
        <li>
          <strong>Local Network (iPhone, iPad and Mac).</strong> Used to find your Mac with Bonjour and connect to it.
          The apps don&apos;t scan or contact other devices for any other purpose.
        </li>
        <li>
          <strong>Accessibility (Mac).</strong> GlideTouch Host needs this macOS permission to move the pointer, click and
          scroll for you. It doesn&apos;t read your screen, your keyboard input or the contents of other apps.
        </li>
      </ul>

      <h2>Website</h2>
      <p>
        This website is hosted by Vercel. Like any web host, Vercel may process basic technical data such as your IP
        address in server logs to deliver and protect the site. We don&apos;t use cookies, analytics or tracking on this
        website.
      </p>

      <h2>Children</h2>
      <p>The apps don&apos;t collect personal information from anyone, including children.</p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we&apos;ll update this page and the &ldquo;Last updated&rdquo; date above. If we ever
        start collecting data, we&apos;ll say so here and in the App Store privacy details before it happens.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
      </p>
    </article>
  );
}
