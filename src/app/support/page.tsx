import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Set up Glidepad and Glidepad Host, and fix common problems.",
};

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "The pointer doesn't move",
    answer: (
      <>
        Glidepad Host needs Accessibility access. On your Mac, open System Settings → Privacy &amp; Security →
        Accessibility and turn on <strong>Glidepad Host</strong>. If it&apos;s already on, turn it off and on again, or
        remove it with the minus button and add it back. This is often needed after an update.
      </>
    ),
  },
  {
    question: "My iPhone or iPad doesn't see my Mac",
    answer: (
      <ul>
        <li>Make sure Glidepad Host is running (look for the pointer icon in the Mac menu bar) and isn&apos;t paused.</li>
        <li>Both devices must be on the same Wi-Fi or local network.</li>
        <li>
          Allow Local Network access: on iPhone, Settings → Privacy &amp; Security → Local Network → Glidepad; on Mac,
          System Settings → Privacy &amp; Security → Local Network → Glidepad Host.
        </li>
        <li>Guest, hotel and many office networks block devices from seeing each other. Try a home network or a personal hotspot.</li>
        <li>Pull down on the list in Glidepad to search again.</li>
      </ul>
    ),
  },
  {
    question: "The pairing code doesn't work",
    answer: (
      <>
        Codes expire after 2 minutes. Click <strong>Pair New Device…</strong> again on the Mac for a fresh code. After 5
        wrong codes, pairing is locked for one minute.
      </>
    ),
  },
  {
    question: "“This Mac doesn't recognize this phone”",
    answer: (
      <>
        The phone was removed in Glidepad Host. In Glidepad, swipe left on the Mac under Paired Macs to forget it, then pair
        again.
      </>
    ),
  },
  {
    question: "How do I stop a phone from controlling my Mac?",
    answer: (
      <>
        Click the Glidepad Host icon in the menu bar and click the trash icon next to the device to revoke it. To stop all
        remote control for a while, turn on <strong>Pause remote control</strong>.
      </>
    ),
  },
  {
    question: "Is my connection secure?",
    answer: (
      <>
        Yes. Devices pair with a one-time code, and every connection is encrypted. Glidepad works only on your local
        network; nothing goes through the internet or our servers. See the <Link href="/privacy">Privacy Policy</Link>.
      </>
    ),
  },
  {
    question: "How do I uninstall Glidepad Host?",
    answer: (
      <>
        Quit it from its menu, turn off Launch at login in its Settings, then drag Glidepad Host from Applications to the
        Trash. You can also remove it from the Accessibility list in System Settings.
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <article className="prose-page mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Support</h1>
      <p className="mt-4">
        Need help with Glidepad? Start with the setup steps and common questions below. If you&apos;re still stuck, email{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> with your iPhone/iPad model, iOS version and
        macOS version.
      </p>

      <h2>Setup</h2>
      <ul>
        <li>
          <strong>Get both apps.</strong> Glidepad for iPhone/iPad from the App Store, and Glidepad Host for Mac from the{" "}
          <Link href="/download">download page</Link>.
        </li>
        <li>
          <strong>Start Glidepad Host.</strong> A pointer icon appears in the menu bar. Click it, then{" "}
          <strong>Grant Access</strong>, and turn on Glidepad Host under Privacy &amp; Security → Accessibility.
        </li>
        <li>
          <strong>Pair.</strong> In the menu bar, click <strong>Pair New Device…</strong>. On your phone, open Glidepad,
          tap your Mac and enter the 6-digit code.
        </li>
      </ul>
      <p>
        Requirements: {site.requirements.ios}; {site.requirements.mac}; both devices on the same network.
      </p>

      <h2>Common questions</h2>
      {faqs.map((faq) => (
        <section key={faq.question}>
          <h3>{faq.question}</h3>
          <div>{faq.answer}</div>
        </section>
      ))}
    </article>
  );
}
