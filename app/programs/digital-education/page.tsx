import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { digitalProgram, focusAreas } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Education & Skills | YONA Foundation",
  description: digitalProgram.text,
};

export default function DigitalEducationPage() {
  const others = focusAreas.filter((area) => area.number !== "01");

  return (
    <main>
      {/* Mint only behind the title and photo, as in the design. */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-14">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/programs" className="hover:text-heading">
              Programs
            </Link>
            <span className="px-2">/</span>
            {digitalProgram.title}
          </p>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_0.75fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                {digitalProgram.label}
              </p>
              <h1 className="mt-3 font-heading text-5xl font-medium leading-tight tracking-tight text-heading">
                Digital Education
                <br />& Skills
              </h1>
              <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
                {digitalProgram.text}
              </p>
            </div>
            <img
              src="/images/classroom.jpg"
              alt="Young people in a training session"
              className="aspect-[8/5] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* White band: the list, the two cards, then the other programs. */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-heading text-4xl font-medium tracking-tight text-heading">
            What this work supports
          </h2>
          <ul className="mt-8 grid max-w-3xl gap-5">
            {digitalProgram.supports.map((line) => (
              <li key={line} className="flex gap-3 text-lg leading-8 text-secondary">
                <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-soft p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                Who it is for
              </p>
              <p className="mt-4 text-lg leading-8 text-heading">
                {digitalProgram.who}
              </p>
            </div>
            <div className="rounded-2xl bg-soft p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                How it happens
              </p>
              <p className="mt-4 text-lg leading-8 text-heading">
                {digitalProgram.how}
              </p>
            </div>
          </div>

          <h2 className="mt-16 font-heading text-[2rem] font-medium tracking-tight text-heading">
            Other focus areas
          </h2>
          <ul className="mt-8 max-w-3xl">
            {others.map((area) => (
              <li key={area.number} className="flex gap-6 py-3">
                <p className="pt-1 text-sm text-secondary">{area.number}</p>
                <div>
                  <h3 className="font-heading text-lg font-medium text-heading">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-secondary">
                    {area.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-band">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-heading text-4xl font-medium tracking-tight text-ink">
            Register your interest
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
