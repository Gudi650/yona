import type { Metadata } from "next";
import Link from "next/link";
import { StatNumbers } from "@/components/StatNumbers";
import { gallery } from "@/lib/site";
import { getNumbers } from "@/lib/numbers";
import { getReports } from "@/lib/reports";
import { getStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Impact | YONA Foundation",
  description:
    "Young people trained, places reached, and the work still underway.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function ImpactPage() {
  const stories = await getStories();
  const stats = await getNumbers();
  const reports = await getReports();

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
          <h1 className={`rise mt-8 ${sectionTitle}`}>Impact and stories</h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
            Young people trained, places reached, and the work still underway.
          </p>
          <StatNumbers
            className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
            stats={stats}
          />
        </div>
      </section>

      {/* 2. Three stories */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Stories</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {stories.map((story, index) => (
              <li key={story.slug} data-d={String(index)} className="rise">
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

      {/* 3. Six photos. The full set lives on the Gallery page. */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Gallery</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.slice(0, 6).map((item, index) => (
              <li key={item.label} data-d={String(index)} className="rise">
                <button
                  type="button"
                  data-gallery=""
                  data-src={item.photo}
                  data-label={item.label}
                  className="w-full text-left"
                >
                  <img
                    src={item.photo}
                    alt={item.label}
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                  <p className="mt-3 text-sm text-secondary">{item.label}</p>
                </button>
              </li>
            ))}
          </ul>
          <Link
            href="/gallery"
            className="mt-10 inline-block text-sm font-medium text-primary hover:text-heading"
          >
            See the gallery
          </Link>
        </div>
      </section>

      {/* 4. Report rows. Download is only a label for now. */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>Reports</h2>
          <ul className="mt-10">
            {reports.map((report, index) => (
              <li
                key={report.slug}
                data-d={String(index)}
                className="rise grid grid-cols-3 items-center border-t border-line py-5"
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
