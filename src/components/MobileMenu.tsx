"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        className="border border-white/20 px-3 py-2 font-display text-sm tracking-wide text-white uppercase"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <div id="mobile-menu" className="absolute right-0 z-50 mt-2 w-56 border border-white/10 bg-steel p-3 shadow-xl">
          <nav className="flex flex-col gap-2 text-sm" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 text-paper/90" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/quote" className="py-1 text-amber" onClick={() => setOpen(false)}>
              Request a quote
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
