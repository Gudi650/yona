import type { Metadata } from "next";
import Link from "next/link";
import { addNumber } from "@/app/admin/numbers/actions";

export const metadata: Metadata = {
  title: "Add number | Admin | YONA Foundation",
  description: "Add a new impact number.",
};

export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

type AdminNewNumberPageProps = {
  searchParams: Promise<{ error?: string }>;
};

// Add screen. Save stores a new number in the database.
export default async function AdminNewNumberPage({
  searchParams,
}: AdminNewNumberPageProps) {
  const { error } = await searchParams;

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
            Add number
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Add number</h1>
          <p className="mt-5 max-w-md text-secondary">Add a new impact number.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form action={addNumber} className="rise">
            <label className="block text-sm text-secondary">
              Number
              <input
                type="text"
                name="number"
                placeholder="1,240"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Label
              <input
                type="text"
                name="label"
                placeholder="youth trained"
                className={line}
              />
            </label>
            {error === "missing" ? (
              <p className="mt-6 text-sm text-heading">Please fill in every field.</p>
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
