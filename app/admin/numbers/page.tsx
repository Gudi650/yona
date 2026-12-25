import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { getNumbers } from "@/lib/numbers";

export const metadata: Metadata = {
  title: "Impact numbers | Admin | YONA Foundation",
  description: "Update the four impact numbers.",
};

export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// List of numbers the admin can open, add, or remove.
export default async function AdminNumbersPage() {
  const stats = await getNumbers();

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
            Impact numbers
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Impact numbers</h1>
          <p className="mt-5 max-w-md text-secondary">
            Update the four numbers on Home and Impact.
          </p>
          <div className="mt-8">
            <Button href="/admin/numbers/new">Add number</Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <ul className="mx-auto max-w-6xl px-6 py-16">
          {stats.map((stat, index) => (
            <li
              key={stat.slug}
              className="group border-t border-line transition-transform duration-200 hover:translate-x-2"
            >
              <div
                className="rise flex flex-wrap items-center justify-between gap-4 py-6"
                data-d={String(index)}
              >
                <div>
                  <h2 className="font-heading text-xl font-medium text-heading transition-colors group-hover:text-primary">
                    {stat.number}
                  </h2>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-secondary">
                    {stat.label}
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <Button href={`/admin/numbers/${stat.slug}`}>Edit</Button>
                  <Link
                    href={`/admin/numbers/${stat.slug}/remove`}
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
