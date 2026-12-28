import Link from "next/link";
import { site } from "@/lib/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink p-2 md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phoneTel}
          className="inline-flex h-12 items-center justify-center border border-amber font-display tracking-wide text-amber uppercase"
        >
          Call {site.phoneDisplay}
        </a>
        <Link
          href="/quote"
          className="inline-flex h-12 items-center justify-center bg-amber font-display tracking-wide text-ink uppercase"
        >
          Get a quote
        </Link>
      </div>
    </div>
  );
}
