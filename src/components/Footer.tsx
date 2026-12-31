import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-4 py-10 pb-28 text-paper md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white uppercase">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-paper/70">
            Machinery rigging, heavy equipment moving, crane coordination, and millwright installation quotes
            for Abilene, Taylor County, and the Big Country.
          </p>
        </div>
        <div>
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Pages</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-amber">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="hover:text-amber">
                Locations
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-amber">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/quote" className="hover:text-amber">
                Request a quote
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-amber">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Contact</p>
          <p className="mt-3">
            <a href={site.phoneTel} className="font-display text-2xl text-amber">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 text-sm text-paper/70">{site.areaLabel}</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs leading-5 text-paper/45">
        Quotes describe planned methods and site constraints. This site does not publish customer reviews,
        testimonials, or client logos. Lift work is planned around applicable OSHA requirements and ASME B30
        rigging practices.
      </p>
    </footer>
  );
}
