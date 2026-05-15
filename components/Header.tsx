"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/data";

type MobileNavLink = {
  href: string;
  label: string;
  cta?: boolean;
};

const mobileLinks: MobileNavLink[] = [
  ...navItems,
  { href: "/kontakt", label: "Kontakt" },
  { href: "/reputation-check", label: "Reputation Check", cta: true }
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f] shadow-[0_1px_0_rgba(255,255,255,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-trust-500/50 bg-trust-500/15 text-sm font-semibold text-trust-500">
            RC
          </span>
          <span className="text-lg font-semibold tracking-wide">ReputationCloud</span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm text-slate-200 lg:flex" aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 transition hover:bg-white/[0.06] hover:text-white ${
                isActive(pathname, item.href) ? "bg-white/[0.08] text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/kontakt"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/[0.06] hover:text-white ${
              isActive(pathname, "/kontakt") ? "bg-white/[0.08] text-white" : "text-slate-200"
            }`}
          >
            Kontakt
          </Link>
          <Link
            href="/reputation-check"
            className="inline-flex items-center justify-center rounded-lg bg-trust-500 px-4 py-2 text-sm font-semibold text-navy-950 shadow-glow transition hover:bg-trust-600 hover:text-white"
          >
            Reputation Check
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white transition hover:bg-white/[0.06] lg:hidden"
          aria-label={isMenuOpen ? "Mobile Navigation schließen" : "Mobile Navigation öffnen"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMenuOpen ? (
        <nav id="mobile-navigation" className="border-t border-white/10 bg-[#07111f] px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile Navigation">
          <div className="mx-auto grid max-w-7xl gap-2">
            {mobileLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={
                  item.cta
                    ? "mt-2 inline-flex items-center justify-center rounded-lg bg-trust-500 px-4 py-3 text-sm font-semibold text-navy-950 shadow-glow transition hover:bg-trust-600 hover:text-white"
                    : `rounded-lg px-4 py-3 text-base font-medium transition hover:bg-white/[0.06] hover:text-white ${
                        isActive(pathname, item.href) ? "bg-white/[0.08] text-white" : "text-slate-200"
                      }`
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
