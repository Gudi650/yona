import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Add program | Admin | YONA Foundation",
  description: "Add a new focus area.",
};

export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

// Add screen only. Save does not store a new program yet.
export default function AdminNewProgramPage() {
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
            Add program
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Add program</h1>
          <p className="mt-5 max-w-md text-secondary">
            Add a new focus area.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form className="rise">
            <label className="block text-sm text-secondary">
              Title
              <input
                type="text"
                placeholder="Program title"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Short sentence
              <input
                type="text"
                placeholder="One short sentence"
                className={line}
              />
            </label>
            <p className="mt-8 text-sm text-secondary">What this work supports</p>
            <input
              type="text"
              placeholder="One line this work supports"
              className={line}
            />
            <label className="mt-8 block text-sm text-secondary">
              Who it is for
              <input
                type="text"
                placeholder="Who this program is for"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              How it happens
              <input
                type="text"
                placeholder="How the work happens"
                className={line}
              />
            </label>
            <div className="mt-8" data-image="">
              <p className="text-sm text-secondary">Image</p>
              <img
                data-preview=""
                alt="New program photo"
                className="mt-2 hidden aspect-[8/5] w-full rounded-2xl object-cover"
              />
              <label
                data-empty=""
                className="mt-2 flex aspect-[8/5] w-full cursor-pointer items-center justify-center rounded-2xl border border-line bg-soft text-sm text-secondary hover:border-primary"
              >
                Choose an image
                <input
                  data-file=""
                  type="file"
                  accept="image/*"
                  className="sr-only"
                />
              </label>
              <div data-actions="" className="mt-4 flex hidden items-center gap-5">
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
            <button
              type="button"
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
