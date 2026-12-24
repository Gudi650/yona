import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { focusAreasFrom, getPrograms } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Programs | YONA Foundation",
  description:
    "Five focus areas for practical skills and real opportunities for Tanzanian youth.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function ProgramsPage() {
  const focusAreas = focusAreasFrom(await getPrograms());

  return (
    <main>
      {/* 1. Intro */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            Programs
          </p>
          <h1 className={`rise mt-4 ${sectionTitle}`}>Five focus areas</h1>
          <p className="mt-6 max-w-md leading-7 text-secondary">
            One goal: practical skills and real opportunities for Tanzanian
            youth.
          </p>
        </div>
      </section>

      {/* 2. The five programs, then the register close */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <ul>
            {focusAreas.map((area, index) => (
              <li
                key={area.number}
                className="group border-t border-line transition-transform duration-200 hover:translate-x-2"
              >
                {/* Fade sits on the inner row, so the hover slide on the li still works. */}
                <div
                  className="rise flex flex-wrap items-center justify-between gap-4 py-6"
                  data-d={String(index)}
                >
                  <div className="flex gap-5">
                    <p className="pt-1 font-heading text-sm font-semibold text-label">
                      {area.number}
                    </p>
                    <div>
                      <h2 className="font-heading text-xl font-medium text-heading transition-colors group-hover:text-primary">
                        {area.title}
                      </h2>
                      <p className="mt-1 max-w-xl text-sm leading-6 text-secondary">
                        {area.text}
                      </p>
                    </div>
                  </div>
                  <Button href={area.href} kind="outline">
                    View program
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teal band, same as the design. */}
      <section className="rise bg-band">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-heading text-4xl font-medium tracking-tight text-ink">
            Ready to take part?
          </h2>
          <div className="mt-8">
            <Button href="/register" kind="light">
              Register
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
