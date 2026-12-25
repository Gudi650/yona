import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { removeNumber } from "@/app/admin/numbers/actions";
import { getNumber, getNumbers } from "@/lib/numbers";

type RemoveStatPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the number name from the URL before it can render.
export const instant = false;

export async function generateStaticParams() {
  const stats = await getNumbers();
  if (!stats.length) return [{ slug: "youth-trained" }];
  return stats.map((stat) => ({ slug: stat.slug }));
}

export async function generateMetadata({
  params,
}: RemoveStatPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stat = await getNumber(slug);

  if (!stat) {
    return { title: "Remove number | Admin | YONA Foundation" };
  }

  return {
    title: `Remove ${stat.label} | Admin | YONA Foundation`,
    description: `Remove ${stat.label}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Confirm screen. Remove deletes the number from the database.
export default async function RemoveStatPage({
  params,
}: RemoveStatPageProps) {
  const { slug } = await params;
  const stat = await getNumber(slug);

  if (!stat) {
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
            <Link href="/admin/numbers" className="hover:text-heading">
              Impact numbers
            </Link>
            <span className="px-2">/</span>
            Remove
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Remove this number?</h1>
          <p className="mt-5 max-w-md text-secondary">{stat.label}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="rise mx-auto flex max-w-2xl flex-wrap items-center gap-5 px-6 py-16">
          <form action={removeNumber}>
            <input type="hidden" name="slug" value={stat.slug} />
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Remove
            </button>
          </form>
          <Link
            href="/admin/numbers"
            className="text-sm text-secondary hover:text-heading"
          >
            Cancel
          </Link>
        </div>
      </section>
    </main>
  );
}
