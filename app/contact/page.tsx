import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { getContact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact | YONA Foundation",
  description: "Send a message, or reach YONA directly.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

export default async function ContactPage() {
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
            Contact
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Contact</h1>
          <p className="mt-5 text-secondary">
            Send a message, or reach YONA directly.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ContactForm contact={contact} />
        </div>
      </section>
    </main>
  );
}
