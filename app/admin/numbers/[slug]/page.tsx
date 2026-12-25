import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { saveNumber } from "@/app/admin/numbers/actions";
import { getNumber, getNumbers } from "@/lib/numbers";

type AdminStatPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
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
}: AdminStatPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stat = await getNumber(slug);

  if (!stat) {
    return { title: "Impact number | Admin | YONA Foundation" };
  }

  return {
    title: `${stat.label} | Admin | YONA Foundation`,
    description: `Update ${stat.label}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

// Edit screen. Save stores the number in the database.
export default async function AdminStatPage({
  params,
  searchParams,
}: AdminStatPageProps) {
  const { slug } = await params;
  const { error, saved } = await searchParams;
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
            {stat.label}
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>{stat.label}</h1>
          <p className="mt-5 max-w-md text-secondary">Update this number.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form action={saveNumber} className="rise">
            <input type="hidden" name="slug" value={stat.slug} />
            <label className="block text-sm text-secondary">
              Number
              <input
                type="text"
                name="number"
                defaultValue={stat.number}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Label
              <input
                type="text"
                name="label"
                defaultValue={stat.label}
                className={line}
              />
            </label>
            {error === "missing" ? (
              <p className="mt-6 text-sm text-heading">Please fill in every field.</p>
            ) : null}
            {saved ? (
              <p className="mt-6 text-sm text-heading">Saved.</p>
            ) : null}
            <button
              type="submit"
              className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Save
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
