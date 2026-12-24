import type { Metadata } from "next";
import Link from "next/link";
import { saveContact } from "@/app/admin/contact/actions";
import { getContact } from "@/lib/contact";
import { mapSrc } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Admin | YONA Foundation",
  description: "Update phone, email, WhatsApp, Instagram, and office.",
};

// This page waits for the session check in the admin layout.
export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

type AdminContactPageProps = {
  searchParams: Promise<{ error?: string; saved?: string }>;
};

// Edit screen. Save stores the details in the database.
export default async function AdminContactPage({
  searchParams,
}: AdminContactPageProps) {
  const contact = await getContact();
  const { error, saved } = await searchParams;

  return (
    <main>
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin" className="hover:text-heading">
              Admin
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin/dashboard" className="hover:text-heading">
              Dashboard
            </Link>
            <span className="px-2">/</span>
            Contact
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Contact</h1>
          <p className="mt-5 max-w-md text-secondary">
            Update phone, email, WhatsApp, Instagram, and office.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <form action={saveContact} className="rise">
            <label className="block text-sm text-secondary">
              Phone
              <input
                type="text"
                name="phone"
                defaultValue={contact.phone}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Email
              <input
                type="email"
                name="email"
                defaultValue={contact.email}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              WhatsApp
              <input
                type="text"
                name="whatsapp"
                defaultValue={contact.whatsapp}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Instagram
              <input
                type="text"
                name="instagram"
                defaultValue={contact.instagram}
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Office place
              <input
                type="text"
                name="office"
                defaultValue={contact.office}
                placeholder="Office address"
                className={line}
              />
            </label>
            <div className="mt-8">
              <p className="text-sm text-secondary">Map</p>
              <iframe
                title="Office map"
                src={mapSrc(contact.office)}
                className="mt-2 h-72 w-full rounded-2xl border border-line"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {error === "missing" ? (
              <p className="mt-6 text-sm text-heading">Please fill in every field.</p>
            ) : null}
            {saved ? (
              <p className="mt-6 text-sm text-heading">Saved.</p>
            ) : null}
            <button
              type="submit"
              className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Save
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
