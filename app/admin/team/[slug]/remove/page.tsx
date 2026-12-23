import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPerson, team } from "@/lib/site";

type RemovePersonPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the person name from the URL before it can render.
export const instant = false;

export function generateStaticParams() {
  return team.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({
  params,
}: RemovePersonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);

  if (!person) {
    return { title: "Remove person | Admin | YONA Foundation" };
  }

  return {
    title: `Remove ${person.name} | Admin | YONA Foundation`,
    description: `Remove ${person.name}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Confirm screen only. Remove does not delete this person yet.
export default async function RemovePersonPage({
  params,
}: RemovePersonPageProps) {
  const { slug } = await params;
  const person = getPerson(slug);

  if (!person) {
    notFound();
  }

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
            <Link href="/admin/team" className="hover:text-heading">
              Team
            </Link>
            <span className="px-2">/</span>
            Remove
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Remove this person?</h1>
          <p className="mt-5 max-w-md text-secondary">{person.name}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="rise mx-auto flex max-w-2xl flex-wrap items-center gap-5 px-6 py-16">
          <button
            type="button"
            className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
          >
            Remove
          </button>
          <Link
            href="/admin/team"
            className="text-sm text-secondary hover:text-heading"
          >
            Cancel
          </Link>
        </div>
      </section>
    </main>
  );
}
