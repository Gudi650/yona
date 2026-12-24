import type { Metadata } from "next";
import Link from "next/link";
import { signOut } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Dashboard | YONA Foundation",
  description: "Choose what to update on the YONA Foundation website.",
};

// This page waits for the session check in the admin layout.
export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// The parts of the site the admin will edit later, one page at a time.
const sections = [
  {
    title: "Contact",
    text: "Phone, email, WhatsApp, Instagram, and office.",
    href: "/admin/contact",
  },
  {
    title: "Programs",
    text: "The five focus areas and their pages.",
    href: "/admin/programs",
  },
  {
    title: "Stories",
    text: "Impact stories and photos.",
    href: "/admin/stories",
  },
  {
    title: "Team",
    text: "Names, roles, and photos.",
    href: "/admin/team",
  },
  {
    title: "Impact numbers",
    text: "The four numbers on Home and Impact.",
    href: "/admin/numbers",
  },
  {
    title: "Reports",
    text: "Name, year, and the file to download.",
    href: "/admin/reports",
  },
  {
    title: "Gallery",
    text: "Photo names and pictures.",
    href: "/admin/gallery",
  },
];

// Dashboard screen. Each Edit opens its own admin page.
export default function AdminDashboardPage() {
  return (
    <main>
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin" className="hover:text-heading">
              Admin
            </Link>
            <span className="px-2">/</span>
            Dashboard
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Dashboard</h1>
          <p className="mt-5 max-w-md text-secondary">
            Choose what to update on the YONA website.
          </p>
          <form action={signOut} className="mt-6">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full border border-primary bg-white px-5 py-2.5 text-sm font-medium text-primary hover:bg-soft"
            >
              Sign out
            </button>
          </form>
        </div>
      </section>

      <section className="bg-white">
        <ul className="mx-auto max-w-6xl px-6 py-16">
          {sections.map((item, index) => (
            <li
              key={item.title}
              className="border-t border-line transition duration-200 hover:-translate-y-1 hover:border-primary"
            >
              <div
                className="rise flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between"
                data-d={String(index)}
              >
                <div>
                  <h2 className="font-heading text-xl font-medium text-heading">
                    {item.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-secondary">
                    {item.text}
                  </p>
                </div>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-heading"
                  >
                    Edit
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-heading"
                  >
                    Edit
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
