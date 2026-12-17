import type { Metadata } from "next";
import Link from "next/link";
import { DonateForm } from "@/components/DonateForm";

export const metadata: Metadata = {
  title: "Donate | YONA Foundation",
  description:
    "Fund training, tools and community projects for young people.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default function DonatePage() {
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
            Donate
          </p>
          <h1 className={`mt-8 ${sectionTitle}`}>Give</h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-secondary">
            Fund training, tools and community projects for young people.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <DonateForm />
        </div>
      </section>
    </main>
  );
}
