import Image from "next/image";
import Link from "next/link";
import { DownloadButtons } from "@/components/DownloadButtons";
import { site } from "@/lib/site";

const features = [
  {
    title: "Feels like a trackpad",
    body: "Move, tap to click, two-finger scroll with momentum, right-click, and click-and-drag, all with haptic feedback.",
  },
  {
    title: "Private by design",
    body: "Everything stays on your local network. No accounts, no cloud, no analytics.",
  },
  {
    title: "Encrypted and paired",
    body: "A one-time 6-digit code pairs your phone with your Mac. Every session is encrypted, and you can revoke a phone at any time.",
  },
];

const steps = [
  { title: "Install GlideTouch Host on your Mac", body: "It lives in the menu bar. Allow Accessibility access so it can move the pointer." },
  { title: "Open GlideTouch on your iPhone or iPad", body: "Your Mac shows up automatically when both are on the same Wi-Fi." },
  { title: "Pair once with a code", body: "Click Pair New Device… on the Mac and type the code on your phone. Next time, just tap." },
];

const gestures = [
  ["One-finger drag", "Move the pointer"],
  ["Tap / double tap", "Click / double-click"],
  ["Two-finger tap", "Right-click"],
  ["Two-finger drag", "Scroll"],
  ["Hold, then drag", "Click and drag"],
  ["Three-finger tap", "Middle-click"],
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#5478ff]/10 to-[#703df0]/15">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center">
          <div className="flex-1 space-y-6">
            <p className="text-sm font-medium uppercase tracking-wide text-brand">{site.tagline}</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Your iPhone is now your Mac&apos;s trackpad.
            </h1>
            <p className="max-w-xl text-lg text-foreground/75">{site.description}</p>
            <DownloadButtons />
          </div>
          <Image
            src="/app-icon.png"
            alt="GlideTouch app icon"
            width={220}
            height={220}
            priority
            className="rounded-[22%] shadow-2xl shadow-[#5b5bf6]/30"
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pt-16">
        <h2 className="mb-6 text-2xl font-semibold">See how it works</h2>
        <video
          src="/videos/how-to-use-glidetouch.mp4"
          poster="/videos/how-to-use-glidetouch-poster.jpg"
          controls
          muted
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-2xl shadow-2xl shadow-[#5b5bf6]/20"
        >
          A 40-second walkthrough: install GlideTouch Host, allow Accessibility, pair with a code, then use your
          iPhone as a trackpad.
        </video>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title}>
            <h2 className="mb-2 font-semibold">{feature.title}</h2>
            <p className="text-foreground/70">{feature.body}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="mb-8 text-2xl font-semibold">How it works</h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="space-y-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-foreground/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Gestures</h2>
          <dl className="divide-y divide-black/5 dark:divide-white/10">
            {gestures.map(([gesture, action]) => (
              <div key={gesture} className="flex justify-between py-2">
                <dt>{gesture}</dt>
                <dd className="text-foreground/60">{action}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Requirements</h2>
          <ul className="space-y-2 text-foreground/75">
            <li>{site.requirements.ios}</li>
            <li>{site.requirements.mac}</li>
            <li>Both devices on the same Wi-Fi or local network</li>
          </ul>
          <p className="mt-6 text-foreground/70">
            Questions? Visit <Link href="/support" className="text-brand underline">Support</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
