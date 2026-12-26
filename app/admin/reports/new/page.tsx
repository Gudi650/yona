import type { Metadata } from "next";
import Link from "next/link";
import { addReport } from "@/app/admin/reports/actions";

export const metadata: Metadata = {
  title: "Add report | Admin | YONA Foundation",
  description: "Add a new impact report.",
};

export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

type AdminNewReportPageProps = {
  searchParams: Promise<{ error?: string }>;
};

// Add screen. Save stores a new report in the database.
export default async function AdminNewReportPage({
  searchParams,
}: AdminNewReportPageProps) {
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
            <Link href="/admin/reports" className="hover:text-heading">
              Reports
            </Link>
            <span className="px-2">/</span>
            Add report
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Add report</h1>
          <p className="mt-5 max-w-md text-secondary">Add a new impact report.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form action={addReport} className="rise">
            <label className="block text-sm text-secondary">
              Name
              <input
                type="text"
                name="name"
                placeholder="Annual report"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Year
              <input
                type="text"
                name="year"
                placeholder="2025"
                className={line}
              />
            </label>
            <div className="mt-8" data-report="">
              <p className="text-sm text-secondary">File</p>
              <p
                data-name=""
                className="mt-2 hidden rounded-2xl border border-line bg-soft px-5 py-8 text-sm text-heading"
              ></p>
              <label
                data-empty=""
                className="mt-2 flex cursor-pointer items-center justify-center rounded-2xl border border-line bg-soft px-5 py-8 text-sm text-secondary hover:border-primary"
              >
                Choose a file
                <input
                  data-file=""
                  type="file"
                  accept=".pdf,application/pdf"
                  className="sr-only"
                />
              </label>
              <div data-actions="" className="mt-4 flex hidden items-center gap-5">
                <button
                  type="button"
                  data-change=""
                  className="text-sm text-primary hover:text-heading"
                >
                  Change file
                </button>
                <button
                  type="button"
                  data-remove=""
                  className="text-sm text-secondary hover:text-heading"
                >
                  Remove
                </button>
              </div>
            </div>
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
