import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { removeReport } from "@/app/admin/reports/actions";
import { getReport, getReports } from "@/lib/reports";

type RemoveReportPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the report name from the URL before it can render.
export const instant = false;

export async function generateStaticParams() {
  const reports = await getReports();
  if (!reports.length) return [{ slug: "annual-report" }];
  return reports.map((report) => ({ slug: report.slug }));
}

export async function generateMetadata({
  params,
}: RemoveReportPageProps): Promise<Metadata> {
  const { slug } = await params;
  const report = await getReport(slug);

  if (!report) {
    return { title: "Remove report | Admin | YONA Foundation" };
  }

  return {
    title: `Remove ${report.name} | Admin | YONA Foundation`,
    description: `Remove ${report.name}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Confirm screen. Remove deletes the report from the database.
export default async function RemoveReportPage({
  params,
}: RemoveReportPageProps) {
  const { slug } = await params;
  const report = await getReport(slug);

  if (!report) {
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
            <Link href="/admin/reports" className="hover:text-heading">
              Reports
            </Link>
            <span className="px-2">/</span>
            Remove
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Remove this report?</h1>
          <p className="mt-5 max-w-md text-secondary">{report.name}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="rise mx-auto flex max-w-2xl flex-wrap items-center gap-5 px-6 py-16">
          <form action={removeReport}>
            <input type="hidden" name="slug" value={report.slug} />
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Remove
            </button>
          </form>
          <Link
            href="/admin/reports"
            className="text-sm text-secondary hover:text-heading"
          >
            Cancel
          </Link>
        </div>
      </section>
    </main>
  );
}
