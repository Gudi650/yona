import Link from "next/link";
import { waysToHelp } from "@/lib/site";
import { focusAreasFrom, getPrograms } from "@/lib/programs";
import { getNumbers, type Stat } from "@/lib/numbers";
import { Button } from "@/components/Button";
import { StatNumbers } from "@/components/StatNumbers";

// Shared look for the big section titles.
const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function HomePage() {
  const programs = await getPrograms();
  const stats = await getNumbers();

  return (
    <main>
      <Hero />
      <WhoWeAre />
      <WhatWeDo programs={programs} />
      <Impact stats={stats} />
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
          {/* Each line fades up on its own. On a wide screen each line is its own row. */}
          <h1 className="mt-5 font-heading text-4xl font-medium leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-[3.25rem]">
            <span className="hero-line inline-block lg:block">Nurturing a</span>{" "}
            <span className="hero-line inline-block lg:block">generation of</span>{" "}
            <span className="hero-line inline-block lg:block">informed, innovative</span>{" "}
            <span className="hero-line inline-block lg:block">and responsible</span>{" "}
            <span className="hero-line inline-block lg:block">youth.</span>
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

          {/* Outer box drifts. Inner frame tilts into the angle from the design. */}
          <PhotoFrame place="left-0 top-16 w-40" drift="hero-drift-a" tilt="hero-tilt-a">
            <img
              src="/images/hero-a.jpg"
              alt="A young woman learning on a laptop"
              className="h-72 w-full object-cover object-[center_30%]"
            />
          </PhotoFrame>

          <PhotoFrame place="left-[132px] top-0 z-10 w-44" drift="hero-drift-b" tilt="hero-tilt-b">
            <img
              src="/images/hero-c.jpg"
              alt="Five young people sitting together outdoors"
              className="h-[340px] w-full object-cover object-[center_30%]"
            />
          </PhotoFrame>

          <PhotoFrame place="right-2 top-12 w-40" drift="hero-drift-c" tilt="hero-tilt-c">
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
  place,
  drift,
  tilt,
  children,
}: {
  place: string;
  drift: string;
  tilt: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`absolute ${place} ${drift}`}>
      <div
        className={`w-full overflow-hidden rounded-[22px] border-[5px] border-white shadow-lg ${tilt}`}
      >
        {children}
      </div>
    </div>
  );
}

function WhoWeAre() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="rise">
            <h2 className={sectionTitle}>Who we are</h2>
            <p className="mt-6 max-w-md leading-7 text-secondary">
              YONA Foundation is a youth-centered non-profit organization shaping
              a generation of innovative and responsible changemakers.
            </p>
            
          </div>

          <div className="grid gap-8">
            <div className="rise border-t border-line pt-6" data-d="1">
              <p className="text-xs font-semibold tracking-[0.14em] text-label">
                OUR VISION
              </p>
              <p className="mt-4 text-xl leading-snug text-heading">
                A society where empowered youth drive change through learning,
                community action, and care for the environment.
              </p>
            </div>
            <div className="rise border-t border-line pt-6" data-d="2">
              <p className="text-xs font-semibold tracking-[0.14em] text-label">
                OUR MISSION
              </p>
              <p className="mt-4 text-xl leading-snug text-heading">
                To nurture a generation of informed, innovative, and responsible
                youth who drive change in education, communities, and the
                environment.
              </p>
            </div>
          </div>
        </div>

        {/* Swap this link later when you have your own photo. 
          src="/images/classroom.jpg"
          alt="Young people in a training session"
          className="mt-14 h-80 w-full rounded-2xl object-cover"
        />
        */}
      </div>
    </section>
  );
}

function WhatWeDo({
  programs,
}: {
  programs: Awaited<ReturnType<typeof getPrograms>>;
}) {
  const focusAreas = focusAreasFrom(programs);

  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-8 px-6 py-20 lg:grid-cols-[36rem_1fr] lg:grid-rows-[auto_1fr]">
        <div className="rise">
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
          className="rise h-72 w-full rounded-2xl object-cover lg:col-start-1 lg:row-start-2 lg:h-full lg:w-0 lg:min-w-full"
          data-d="1"
        />

        <ul className="border-t border-line lg:col-start-2 lg:row-start-2">
          {focusAreas.map((area, index) => (
            <li
              key={area.number}
              className="group border-b border-line transition-transform duration-200 hover:translate-x-2"
            >
              <div className="rise flex gap-5 py-6" data-d={String(index)}>
                <p className="pt-1 font-heading text-sm font-semibold text-label">
                  {area.number}
                </p>
                <div>
                  <h3 className="font-heading text-xl font-medium text-heading transition-colors group-hover:text-primary">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-secondary">{area.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Impact({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className={sectionTitle}>Our impact</h2>
        <StatNumbers
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
          stats={stats}
        />
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-20 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className={sectionTitle}>Get involved</h2>
        <ul className="grid gap-8 sm:grid-cols-3">
          {waysToHelp.map((way) => (
            <li key={way.title} className="flex flex-col border-t border-line pt-6 transition duration-200 hover:-translate-y-1 hover:border-primary">
              <h3 className="font-heading text-xl font-medium text-heading">
                {way.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-secondary">{way.text}</p>
              <div className="mt-auto pt-5">
                <Button href={way.href}>{way.button}</Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
