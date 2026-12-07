import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/5 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.developer}
        </p>
        <ul className="flex gap-6">
          <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
          <li><Link href="/support" className="hover:text-foreground">Support</Link></li>
          <li><a href={`mailto:${site.supportEmail}`} className="hover:text-foreground">Contact</a></li>
        </ul>
      </div>
      <p className="mx-auto max-w-5xl px-6 pb-8 text-xs text-foreground/40">
        Mac, iPhone, iPad and macOS are trademarks of Apple Inc. GlideTouch is not affiliated with or endorsed by Apple Inc.
      </p>
    </footer>
  );
}
