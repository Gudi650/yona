import Link from "next/link";
import type { Contact } from "@/lib/contact";
import {
  emailHref,
  instagramHref,
  navLinks,
  phoneHref,
  site,
  takePartLinks,
  whatsappHref,
} from "@/lib/site";
import { LanguageSwitch } from "@/components/LanguageSwitch";

// The dark bar at the bottom of every page.
export function Footer({ contact }: { contact: Contact }) {
  return (
    <footer className="bg-footer text-footer-text">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-semibold text-white">
            {site.name}
          </p>
          <p className="mt-3 text-sm leading-6">
            {site.aboutLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <FooterColumn title="Explore" links={navLinks} />
        <FooterColumn title="Take part" links={takePartLinks} />

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-accent">
            CONTACT
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={phoneHref(contact.phone)}>Phone {contact.phone}</a>
            </li>
            <li>
              <a href={whatsappHref(contact.whatsapp)}>
                WhatsApp {contact.whatsapp}
              </a>
            </li>
            <li>
              <a href={emailHref(contact.email)}>{contact.email}</a>
            </li>
            <li>
              <a href={instagramHref(contact.instagram)}>
                Instagram {contact.instagram}
              </a>
            </li>
            <li>{site.place}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-white/15 px-6 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 YONA Foundation. All rights reserved.</p>
        <LanguageSwitch light />
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-accent">
        {title.toUpperCase()}
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
