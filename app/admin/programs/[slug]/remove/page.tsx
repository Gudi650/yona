import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { removeProgram } from "@/app/admin/programs/actions";
import { getProgram, getPrograms } from "@/lib/programs";

type RemoveProgramPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the program name from the URL before it can render.
export const instant = false;

export async function generateStaticParams() {
  const programs = await getPrograms();
  if (!programs.length) return [{ slug: "digital-education" }];
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: RemoveProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgram(slug);

  if (!program) {
    return { title: "Remove program | Admin | YONA Foundation" };
  }

  return {
    title: `Remove ${program.title} | Admin | YONA Foundation`,
    description: `Remove ${program.title}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Confirm screen. Remove deletes the program from the database.
export default async function RemoveProgramPage({
  params,
}: RemoveProgramPageProps) {
  const { slug } = await params;
  const program = await getProgram(slug);

  if (!program) {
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
            <Link href="/admin/programs" className="hover:text-heading">
              Programs
            </Link>
            <span className="px-2">/</span>
            Remove
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Remove this program?</h1>
          <p className="mt-5 max-w-md text-secondary">{program.title}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="rise mx-auto flex max-w-2xl flex-wrap items-center gap-5 px-6 py-16">
          <form action={removeProgram}>
            <input type="hidden" name="slug" value={program.slug} />
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Remove
            </button>
          </form>
          <Link
            href="/admin/programs"
            className="text-sm text-secondary hover:text-heading"
          >
            Cancel
          </Link>
        </div>
      </section>
    </main>
  );
}
