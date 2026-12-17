import type { Metadata } from "next";
import Link from "next/link";
import { gallery, reports, stats, stories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impact | YONA Foundation",
  description:
    "Young people trained, places reached, and the work still underway.",
};

const sectionTitle =
  "font-heading text-3xl font-medium tracking-tight text-heading";

export default function ImpactPage() {
  return (
    <main className="bg-soft">
      {/* Title */}
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-14">
        <p className="text-sm text-secondary">
          <Link href="/" className="hover:text-heading">
            Home
          </Link>
          <span className="px-2">/</span>
          Impact
        </p>
        <h1 className="mt-4 font-heading text-5xl font-medium tracking-tight text-heading">
          Impact and stories
        </h1>
        <p className="mt-5 text-lg text-secondary">
          Young people trained, places reached, and the work still underway.
        </p>
      </section>

      {/* Numbers, then the three stories, on white. */}
      <section>
        <div className="mx-auto max-w-6xl bg-white pt-8">
          <ul className="mx-6 grid grid-cols-2 bg-band md:grid-cols-4">
            {stats.map((stat, index) => (
              <li key={stat.label} className="relative px-4 py-12 text-center">
                {index > 0 ? (
                  <span className="absolute top-1/2 left-0 hidden h-14 w-px -translate-y-1/2 bg-white/70 md:block" />
                ) : null}
                <p className="font-heading text-5xl font-semibold text-ink">
                  {stat.number}
                </p>
                <p className="mt-2 text-sm text-ink">{stat.label}</p>
              </li>
            ))}
          </ul>

          <div className="px-6 py-14">
            <h2 className={sectionTitle}>Stories</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {stories.map((story) => (
                <li
                  key={story.slug}
                  className="rounded-2xl border border-line p-3"
                >
                  <img
                    src={story.photo}
                    alt=""
                    className="h-52 w-full rounded-xl object-cover"
                  />
                  <div className="px-2 pt-4 pb-3">
                    <p className="text-xs font-medium text-label">{story.date}</p>
                    <h3 className="mt-2 font-heading text-lg font-medium text-heading">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-secondary">
                      {story.text}
                    </p>
                    <Link
                      href={`/impact/${story.slug}`}
                      className="mt-3 inline-block text-sm font-medium text-primary hover:text-heading"
                    >
                      Read story
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Six labelled photos */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={sectionTitle}>Gallery</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {gallery.map((item) => (
            <li key={item.label} className="relative overflow-hidden rounded-xl">
              <img
                src={item.photo}
                alt={item.label}
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="absolute inset-x-0 bottom-0 bg-ink px-2 py-1.5 text-xs text-white">
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Report list. Download is only a label for now. */}
      <section>
        <div className="mx-auto max-w-6xl bg-white px-6 py-14 sm:px-10">
          <h2 className={sectionTitle}>Reports</h2>
          <ul className="mt-8 rounded-2xl border border-line px-6">
            {reports.map((report) => (
              <li
                key={report.name}
                className="grid grid-cols-3 items-center border-b border-line py-5 last:border-b-0"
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
