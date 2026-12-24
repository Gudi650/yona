import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { saveProgram } from "@/app/admin/programs/actions";
import { getProgram, getPrograms } from "@/lib/programs";

type AdminProgramPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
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
}: AdminProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgram(slug);

  if (!program) {
    return { title: "Program | Admin | YONA Foundation" };
  }

  return {
    title: `${program.title} | Admin | YONA Foundation`,
    description: `Update ${program.title}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

// Edit screen. Save stores the words in the database.
export default async function AdminProgramPage({
  params,
  searchParams,
}: AdminProgramPageProps) {
  const { slug } = await params;
  const { error, saved } = await searchParams;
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
            {program.title}
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>{program.title}</h1>
          <p className="mt-5 max-w-md text-secondary">
            Update this focus area.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form action={saveProgram} className="rise">
            <input type="hidden" name="slug" value={program.slug} />
            <label className="block text-sm text-secondary">
              Title
              <input
                type="text"
                name="title"
                defaultValue={program.title}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Short sentence
              <input
                type="text"
                name="text"
                defaultValue={program.text}
                className={line}
              />
            </label>
            <p className="mt-8 text-sm text-secondary">What this work supports</p>
            {program.supports.map((item, index) => (
              <input
                key={`${program.slug}-${index}`}
                type="text"
                name="supports"
                defaultValue={item}
                className={line}
              />
            ))}
            <label className="mt-8 block text-sm text-secondary">
              Who it is for
              <input
                type="text"
                name="who"
                defaultValue={program.who}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              How it happens
              <input
                type="text"
                name="how"
                defaultValue={program.how}
                className={line}
              />
            </label>
            <div className="mt-8" data-image="">
              <p className="text-sm text-secondary">Image</p>
              <img
                data-preview=""
                src={program.photo}
                alt="Current program photo"
                className="mt-2 aspect-[8/5] w-full rounded-2xl object-cover"
              />
              <label
                data-empty=""
                className="mt-2 hidden aspect-[8/5] w-full cursor-pointer items-center justify-center rounded-2xl border border-line bg-soft text-sm text-secondary hover:border-primary flex"
              >
                Choose an image
                <input
                  data-file=""
                  type="file"
                  accept="image/*"
                  className="sr-only"
                />
              </label>
              <div data-actions="" className="mt-4 flex items-center gap-5">
                <button
                  type="button"
                  data-change=""
                  className="text-sm text-primary hover:text-heading"
                >
                  Change image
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
