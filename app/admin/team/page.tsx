import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { team } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team | Admin | YONA Foundation",
  description: "Update the team.",
};

export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// List of people the admin can open. Saving comes later.
export default function AdminTeamPage() {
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
            <Link href="/admin/dashboard" className="hover:text-heading">
              Dashboard
            </Link>
            <span className="px-2">/</span>
            Team
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Team</h1>
          <p className="mt-5 max-w-md text-secondary">
            Update names, roles, and photos.
          </p>
          <div className="mt-8">
            <Button href="/admin/team/new">Add person</Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <ul className="mx-auto max-w-6xl px-6 py-16">
          {team.map((person, index) => (
            <li
              key={person.slug}
              className="group border-t border-line transition-transform duration-200 hover:translate-x-2"
            >
              <div
                className="rise flex flex-wrap items-center justify-between gap-4 py-6"
                data-d={String(index)}
              >
                <div className="flex gap-5">
                  <img
                    src={person.photo}
                    alt=""
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <h2 className="font-heading text-xl font-medium text-heading transition-colors group-hover:text-primary">
                      {person.name}
                    </h2>
                    <p className="mt-1 max-w-xl text-sm leading-6 text-secondary">
                      {person.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <Button href={`/admin/team/${person.slug}`}>Edit</Button>
                  <Link
                    href={`/admin/team/${person.slug}/remove`}
                    className="text-sm text-secondary hover:text-heading"
                  >
                    Remove
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
