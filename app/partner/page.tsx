import type { Metadata } from "next";
import Link from "next/link";
import { PartnerForm } from "@/components/PartnerForm";

export const metadata: Metadata = {
  title: "Partner with us | YONA Foundation",
  description: "Work with us at local, national, and global levels.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default function PartnerPage() {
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
            Partner
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Partner with us</h1>
          <p className="mt-5 text-secondary">
            Work with us at local, national, and global levels.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <PartnerForm />
        </div>
      </section>
    </main>
  );
}
