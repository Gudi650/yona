import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { team, workPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | YONA Foundation",
  description:
    "YONA Foundation empowers young people in Tanzania through learning, entrepreneurship, leadership, and community work.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const gaps = [
  "Digital education",
  "Skills training",
  "Entrepreneurship",
  "Mentorship",
];

export default function AboutPage() {
  return (
    <main>
      {/* 1. Who we are */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-20 lg:grid-cols-2">
          <div className="rise">
            <p className="text-sm text-secondary">
              <Link href="/" className="hover:text-heading">
                Home
              </Link>
              <span className="px-2">/</span>
              About
            </p>
            <h1 className={`mt-4 ${sectionTitle}`}>Who we are</h1>
            <p className="mt-6 max-w-md leading-7 text-secondary">
              YONA Foundation is a youth-centered non-profit organization which
              aims to empower young people through transformative learning,
              entrepreneurship, leadership development, and hands-on community
              and environmental projects.
            </p>
          </div>
          <img
            src="/images/classroom.jpg"
            alt="Young people in a training session"
            className="rise h-80 w-full rounded-2xl object-cover"
            data-d="1"
          />
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
          <div className="rise border-t border-line pt-6" data-d="2">
            <p className="text-xs font-semibold tracking-[0.14em] text-label">
              OUR VISION
            </p>
            <p className="mt-4 text-xl leading-snug text-heading">
              A society where empowered youth drive change through learning,
              community action, and care for the environment.
            </p>
          </div>
          <div className="rise border-t border-line pt-6" data-d="3">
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
      </section>

      {/* 2. The challenge */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={sectionTitle}>The challenge</h2>
            <p className="mt-6 max-w-sm leading-7 text-secondary">
              Many young people in rural and underserved areas are left out.
            </p>
          </div>
          <div>
            <ul>
              {gaps.map((gap) => (
                <li
                  key={gap}
                  data-d={String(gaps.indexOf(gap))}
                  className="rise border-t border-line py-4 font-heading text-xl text-heading"
                >
                  {gap}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-7 text-secondary">
              This leads to high unemployment and underemployment.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The work */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className={sectionTitle}>What we work on</h2>
          <ol className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {workPoints.map((point, index) => (
              <li
                key={point}
                data-d={String(index)}
                className="rise flex gap-4 border-t border-line py-5 text-secondary"
              >
                <span className="font-heading text-sm font-semibold text-label">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl border-t border-line pt-6 leading-7 text-secondary">
            How we work: the approach is holistic and inclusive. It combines
            training, mentorship, community engagement, and partnerships, with
            practical learning and real-world application.
          </p>
        </div>
      </section>

      {/* 4. People */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className={sectionTitle}>Team</h2>
          <p className="mt-4 text-secondary">
            The people guiding training, partnerships, and community work.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person) => (
              <li key={person.name} className="border-t border-line pt-6 transition duration-200 hover:-translate-y-1 hover:border-primary">
                <p className="font-heading text-xl text-heading">{person.name}</p>
                <p className="mt-2 text-sm text-label">{person.role}</p>
                <img
                  src={person.photo}
                  alt={person.name}
                  className="mt-4 h-56 w-full rounded-2xl object-cover"
                />
              </li>
            ))}
          </ul>

          <div className="mt-16 border-t border-line pt-10">
            <h2 className={sectionTitle}>Be part of the work</h2>
            <p className="mt-4 max-w-xl text-secondary">
              Join a program, or offer your time as a mentor, trainer, or
              organizer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/register">Join a program</Button>
              <Button href="/volunteer" kind="outline">
                Volunteer
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
