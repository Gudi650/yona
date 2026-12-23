import type { Metadata } from "next";
import Link from "next/link";
import { gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery | YONA Foundation",
  description: "Photos from training, community days, and youth projects.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Full photo set. A click opens the photo larger.
export default function GalleryPage() {
  return (
    <main>
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            Gallery
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Gallery</h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
            Photos from training, community days, and youth projects.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
            {gallery.map((item, index) => (
              <li key={item.label} data-d={String(index)} className="rise">
                <button
                  type="button"
                  data-gallery=""
                  data-src={item.photo}
                  data-label={item.label}
                  className="w-full text-left transition duration-200 hover:-translate-y-1"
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
        </div>
      </section>
    </main>
  );
}
