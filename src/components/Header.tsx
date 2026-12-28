import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { site } from "@/lib/site";

const shortNav = [
  { href: "/services", label: "Services" },
  { href: "/services/machinery-rigging", label: "Machinery" },
  { href: "/services/data-center-rigging", label: "Data Center" },
  { href: "/services/crane-and-heavy-lift", label: "Crane & Lift" },
  { href: "/services/heavy-equipment-hauling", label: "Hauling" },
  { href: "/services/millwright-services", label: "Millwright" },
  { href: "/service-areas", label: "Areas" },
  { href: "/guides/machinery-rigging-cost-abilene-tx", label: "Cost Guide" },
] as const;

export function Header() {
  return (
    <header className="border-b border-white/10 bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-amber font-display text-lg text-amber">
            AR
          </span>
          <span>
            <span className="block whitespace-nowrap font-display text-xl tracking-wide text-white uppercase">
              {site.name}
            </span>
            <span className="block whitespace-nowrap text-xs tracking-wide text-paper/60">
              Abilene, TX · Big Country
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-3 text-sm xl:flex" aria-label="Primary">
          {shortNav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-paper/80 hover:text-amber">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={site.phoneTel} className="whitespace-nowrap font-display text-lg tracking-wide text-amber">
            {site.phoneDisplay}
          </a>
          <Link
            href="/quote"
            className="inline-flex h-10 items-center whitespace-nowrap bg-amber px-4 font-display text-sm tracking-wide text-ink uppercase"
          >
            Get a quote
          </Link>
        </div>
        <MobileMenu />
      </div>
      <nav
        className="hidden gap-4 overflow-x-auto border-t border-white/10 px-4 py-2 text-sm md:flex xl:hidden"
        aria-label="Tablet"
      >
        {shortNav.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap text-paper/80">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
