import Link from "next/link";
import { focusAreas, stats, waysToHelp } from "@/lib/site";
import { Button } from "@/components/Button";

// Shared look for the big section titles.
const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WhoWeAre />
      <WhatWeDo />
      <Impact />
      <GetInvolved />
    </main>
  );
}

function Hero() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-label">
            YOUTH-CENTERED · NON-PROFIT · TANZANIA
          </p>
          {/* Each line is its own row on a wide screen, same as the design. */}
          <h1 className="mt-5 font-heading text-4xl font-medium leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-[3.25rem]">
            <span className="lg:block">Nurturing a</span>{" "}
            <span className="lg:block">generation of</span>{" "}
            <span className="lg:block">informed, innovative</span>{" "}
            <span className="lg:block">and responsible</span>{" "}
            <span className="lg:block">youth.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-secondary">
            We empower young people through transformative learning,
            entrepreneurship, leadership development, and hands-on community and
            environmental projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/register">Join our programs</Button>
            <Button href="/volunteer" kind="outline">
              Become a volunteer
            </Button>
          </div>
        </div>

        {/* Three tilted photos, matching the design. Hidden details are just decoration. */}
        <div className="relative mx-auto h-[460px] w-full max-w-[540px]">
          <span className="absolute left-6 top-2 h-3.5 w-3.5 rounded-full bg-accent" />
          <span className="absolute right-4 top-16 h-2.5 w-2.5 rounded-full bg-band" />

          <PhotoFrame className="left-0 top-16 w-40 -rotate-[16deg]">
            <img
              src="/images/hero-a.jpg"
              alt="A young woman learning on a laptop"
              className="h-72 w-full object-cover object-[center_30%]"
            />
          </PhotoFrame>

          <PhotoFrame className="left-[132px] top-0 z-10 w-44 rotate-[8deg]">
            <img
              src="/images/hero-c.jpg"
              alt="Five young people sitting together outdoors"
              className="h-[340px] w-full object-cover object-[center_30%]"
            />
          </PhotoFrame>

          <PhotoFrame className="right-2 top-12 w-40 rotate-[14deg]">
            <img
              src="/images/hero-b.jpg"
              alt="Hands holding soil and a small green plant"
              className="h-72 w-full object-cover"
            />
          </PhotoFrame>
        </div>
      </div>
    </section>
  );
}

function PhotoFrame({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute overflow-hidden rounded-[22px] border-[5px] border-white shadow-lg ${className}`}
    >
      {children}
    </div>
  );
}

function WhoWeAre() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className={sectionTitle}>Who we are</h2>
        <p className="mt-6 max-w-md leading-7 text-secondary">
          YONA Foundation is a youth-centered non-profit organization shaping a
          generation of innovative and responsible changemakers.
        </p>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-label">
              OUR VISION
            </p>
            <p className="mt-4 max-w-md text-xl leading-snug text-heading">
              A society where empowered youth drive change through learning,
              community action, and care for the environment.
            </p>
          </div>
          <img
            src="/images/classroom.jpg"
            alt="Young people in a training session"
            className="h-64 w-full rounded-2xl object-cover"
          />
          <img
            src="/images/hero-c.jpg"
            alt="A group of young people smiling together"
            className="h-64 w-full rounded-2xl object-cover object-[center_72%]"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-label">
              OUR MISSION
            </p>
            <p className="mt-4 max-w-md text-xl leading-snug text-heading">
              To nurture a generation of informed, innovative, and responsible
              youth who drive change in education, communities, and the
              environment.
            </p>
          </div>
        </div>

        <Link
          href="/about"
          className="mt-8 inline-block text-sm font-semibold text-heading hover:underline"
        >
          About YONA
        </Link>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-8 px-6 py-20 lg:grid-cols-[36rem_1fr] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 className={sectionTitle}>What we do</h2>
          {/* This line sets the photo width, so the photo ends at the word "real". */}
          <p className="mt-4 leading-7 text-secondary lg:w-fit">
            <span className="lg:block">
              Five focus areas, one goal: practical skills and real
            </span>{" "}
            opportunities for Tanzanian youth.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
          alt="Young people working together around a laptop"
          className=" h-72 w-full rounded-2xl object-cover lg:col-start-1 lg:row-start-2 lg:h-full lg:w-0 lg:min-w-full"
        />

        <ul className="border-t border-line lg:col-start-2 lg:row-start-2">
          {focusAreas.map((area) => (
            <li
              key={area.number}
              className="group flex gap-5 border-b border-line py-6 transition-transform duration-200 hover:translate-x-2"
            >
              <p className="pt-1 font-heading text-sm font-semibold text-label">
                {area.number}
              </p>
              <div>
                <h3 className="font-heading text-xl font-medium text-heading transition-colors group-hover:text-primary">
                  {area.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-secondary">{area.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="bg-white pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className={sectionTitle}>Our impact</h2>
      </div>

      {/* Teal bar stays full width. Numbers sit in the same side margin as the rest of the page. */}
      <div className="mt-12 bg-soft">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 px-6 text-ink md:grid-cols-4">
          {stats.map((stat, index) => (
            <li key={stat.label} className="relative px-3 py-14 text-center md:py-16">
              {index > 0 ? (
                <span className="absolute top-1/2 left-0 hidden h-16 w-px -translate-y-1/2 bg-ink md:block" />
              ) : null}
              <p className="font-heading text-4xl font-bold md:text-6xl">{stat.number}</p>
              <p className="mt-2 text-sm">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={sectionTitle}>Get involved</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {waysToHelp.map((way) => (
            <li
              key={way.title}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-[0_10px_30px_rgba(11,79,79,0.05)]"
            >
              <h3 className="font-heading text-2xl font-medium text-heading">
                {way.title}
              </h3>
              <p className="mt-3 flex-1 leading-7 text-secondary">{way.text}</p>
              <div className="mt-8">
                <Button href={way.href}>{way.button}</Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
