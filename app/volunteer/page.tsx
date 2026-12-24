import type { Metadata } from "next";
import Link from "next/link";
import { VolunteerForm } from "@/components/VolunteerForm";
import { getContact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Volunteer | YONA Foundation",
  description:
    "Share your time and skills as a mentor, trainer, or organizer.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function VolunteerPage() {
  const contact = await getContact();

  return (
    <main>
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/get-involved" className="hover:text-heading">
              Get involved
            </Link>
            <span className="px-2">/</span>
            Volunteer
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Volunteer</h1>
          <p className="mt-5 text-secondary">
            Share your time and skills as a mentor, trainer, or organizer.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <VolunteerForm contact={contact} />
        </div>
      </section>
    </main>
  );
}
