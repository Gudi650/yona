"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";
import { Button } from "@/components/Button";
import { LanguageSwitch } from "@/components/LanguageSwitch";

// The white bar at the top of every page.
// Donate, volunteer, partner, and register sit under Get involved.
const involved = ["/donate", "/volunteer", "/partner", "/register"];

function linkIsActive(pathname: string, href: string) {
  if (href === "/get-involved") {
    return (
      pathname === href || involved.some((path) => pathname.startsWith(path))
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="relative bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="leading-none" onClick={closeMenu}>
          <span className="block font-heading text-2xl font-bold tracking-wide text-primary">
            YONA
          </span>
          <span className="block text-[10px] font-semibold tracking-[0.18em] text-accent">
            FOUNDATION
          </span>
        </Link>

        {/* Desktop menu sits in the middle of the bar. */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm ${
                linkIsActive(pathname, link.href)
                  ? "font-semibold text-primary"
                  : "text-secondary hover:text-heading"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitch />
          <Button href="/donate">Donate</Button>
        </div>

        {/* On a phone, the links hide behind this button. */}
        <button
          type="button"
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="block h-0.5 w-6 bg-heading" />
          <span className="block h-0.5 w-6 bg-heading" />
          <span className="block h-0.5 w-6 bg-heading" />
        </button>
      </div>

      {menuOpen ? (
        <nav className="flex flex-col gap-4 border-t border-line px-6 py-5 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                linkIsActive(pathname, link.href)
                  ? "font-semibold text-primary"
                  : "text-secondary"
              }
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <LanguageSwitch />
          <Button href="/donate">Donate</Button>
        </nav>
      ) : null}
    </header>
  );
}
