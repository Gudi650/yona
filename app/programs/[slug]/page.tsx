import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { getProgram, getPrograms } from "@/lib/programs";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the program name from the URL before it can render.
export const instant = false;

// Builds one page per program in the database.
export async function generateStaticParams() {
  const programs = await getPrograms();
  if (!programs.length) return [{ slug: "digital-education" }];
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgram(slug);

  if (!program) {
    return { title: "Program | YONA Foundation" };
  }

  return {
    title: `${program.title} | YONA Foundation`,
    description: program.text,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const programs = await getPrograms();
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    notFound();
  }

  const others = programs.filter((item) => item.slug !== program.slug);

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
            {program.title}
          </p>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_0.75fr]">
            <div className="rise">
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                Focus area {program.number}
              </p>
              <h1 className="mt-3 font-heading text-5xl font-medium leading-tight tracking-tight text-heading">
                {program.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
                {program.text}
              </p>
            </div>
            <img
              src={program.photo}
              alt="Young people in a training session"
              className="rise aspect-[8/5] w-full rounded-2xl object-cover"
              data-d="1"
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
            {program.supports.map((line, index) => (
              <li
                key={line}
                data-d={String(index)}
                className="rise flex gap-3 text-lg leading-8 text-secondary"
              >
                <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rise rounded-2xl bg-soft p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                Who it is for
              </p>
              <p className="mt-4 text-lg leading-8 text-heading">{program.who}</p>
            </div>
            <div className="rise rounded-2xl bg-soft p-8" data-d="1">
              <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
                How it happens
              </p>
              <p className="mt-4 text-lg leading-8 text-heading">{program.how}</p>
            </div>
          </div>

          <h2 className="mt-16 font-heading text-[2rem] font-medium tracking-tight text-heading">
            Other focus areas
          </h2>
          <ul className="mt-8 max-w-3xl">
            {others.map((area, index) => (
              <li
                key={area.slug}
                data-d={String(index)}
                className="rise flex gap-6 py-3"
              >
                <p className="pt-1 text-sm text-secondary">{area.number}</p>
                <div>
                  <h3 className="font-heading text-lg font-medium text-heading">
                    <Link href={`/programs/${area.slug}`} className="hover:text-primary">
                      {area.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-secondary">{area.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rise bg-band">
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
