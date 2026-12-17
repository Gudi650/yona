import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { getInvolved } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get involved | YONA Foundation",
  description: "Give, volunteer, partner, or register for a program.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default function GetInvolvedPage() {
  return (
    <main className="bg-soft">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm text-secondary">
          <Link href="/" className="hover:text-heading">
            Home
          </Link>
          <span className="px-2">/</span>
          Get involved
        </p>
        <h1 className={`mt-8 ${sectionTitle}`}>Get involved</h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
          Give, volunteer, partner, or register for a program.
        </p>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {getInvolved.map((way) => (
            <li key={way.title} className="flex flex-col border-t border-line pt-6">
              <h2 className="font-heading text-xl font-medium text-heading">
                {way.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-secondary">{way.text}</p>
              <div className="mt-auto pt-5">
                <Button href={way.href}>{way.button}</Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
