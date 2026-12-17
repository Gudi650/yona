import type { Metadata } from "next";
import Link from "next/link";
import { gallery, reports, stats, stories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impact | YONA Foundation",
  description:
    "Young people trained, places reached, and the work still underway.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default function ImpactPage() {
  return (
    <main>
      {/* 1. Heading and the four numbers */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            Impact
          </p>
          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <h1 className={sectionTitle}>Impact and stories</h1>
              <p className="mt-5 max-w-sm text-lg leading-8 text-secondary">
                Young people trained, places reached, and the work still
                underway.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-10">
              {stats.map((stat) => (
                <li key={stat.label} className="border-t border-line pt-6">
                  <p className="font-heading text-4xl font-medium text-heading md:text-5xl">
                    {stat.number}
                  </p>
                  <p className="mt-3 text-sm text-label">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Three stories */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Stories</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {stories.map((story) => (
              <li key={story.slug}>
                <img
                  src={story.photo}
                  alt=""
                  className="h-52 w-full rounded-2xl object-cover"
                />
                <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-label uppercase">
                  {story.date}
                </p>
                <h3 className="mt-2 font-heading text-xl font-medium text-heading">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {story.text}
                </p>
                <Link
                  href={`/impact/${story.slug}`}
                  className="mt-4 inline-block text-sm font-medium text-primary hover:text-heading"
                >
                  Read story
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Six photos, name under each one */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Gallery</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.map((item) => (
              <li key={item.label}>
                <img
                  src={item.photo}
                  alt={item.label}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
                <p className="mt-3 text-sm text-secondary">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Report rows. Download is only a label for now. */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Reports</h2>
          <ul className="mt-10">
            {reports.map((report) => (
              <li
                key={report.name}
                className="grid grid-cols-3 items-center border-t border-line py-5"
              >
                <p className="font-medium text-heading">{report.name}</p>
                <p className="text-center text-secondary">{report.year}</p>
                <span className="text-right text-sm font-medium text-primary">
                  Download
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
