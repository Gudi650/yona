import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/RegisterForm";
import { getContact } from "@/lib/contact";
import { getPrograms } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Join a program | YONA Foundation",
  description: "Register your interest in one of the five focus areas.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function RegisterPage() {
  const contact = await getContact();
  const programs = await getPrograms();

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
            Register
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Join a program</h1>
          <p className="mt-5 text-secondary">
            Register your interest in one of the five focus areas.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <RegisterForm contact={contact} programs={programs} />
        </div>
      </section>
    </main>
  );
}
