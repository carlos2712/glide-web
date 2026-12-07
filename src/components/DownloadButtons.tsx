import { site } from "@/lib/site";

function Button({ href, label, sublabel, primary }: { href: string | null; label: string; sublabel: string; primary?: boolean }) {
  const base = "flex min-w-56 flex-col rounded-xl px-5 py-3 text-left transition";
  const style = primary
    ? "bg-brand text-white hover:bg-brand-dark"
    : "border border-black/10 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5";
  if (!href) {
    return (
      <div aria-disabled className={`${base} ${style} cursor-not-allowed opacity-60`}>
        <span className="font-semibold">{label}</span>
        <span className="text-sm opacity-80">Coming soon</span>
      </div>
    );
  }
  return (
    <a href={href} className={`${base} ${style}`}>
      <span className="font-semibold">{label}</span>
      <span className="text-sm opacity-80">{sublabel}</span>
    </a>
  );
}

export function DownloadButtons() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button href={site.appStoreUrl} label="GlideTouch for iPhone & iPad" sublabel="Download on the App Store" primary />
      <Button
        href={site.macDownloadUrl}
        label="GlideTouch Host for Mac"
        sublabel={site.macVersion ? `Free download · v${site.macVersion}` : "Free download"}
      />
    </div>
  );
}
