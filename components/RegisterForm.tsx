"use client";

import { useState } from "react";
import type { Contact } from "@/lib/contact";
import type { Program } from "@/lib/programs";
import { emailHref, phoneHref } from "@/lib/site";

// The register form. Register does not send anything yet.
export function RegisterForm({
  contact,
  programs,
}: {
  contact: Contact;
  programs: Program[];
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [place, setPlace] = useState("");
  const [area, setArea] = useState("");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

  function pill(selected: boolean) {
    return `rounded-full px-4 py-2 text-sm ${
      selected
        ? "is-on bg-primary text-white"
        : "border border-line text-heading hover:border-primary"
    }`;
  }

  return (
    <div
      data-live="register"
      className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="rise">
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block text-sm text-secondary">
            Full name
            <input
              data-field="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Daniel Kato"
              className={line}
            />
          </label>
          <label className="block text-sm text-secondary">
            Phone
            <input
              data-field="phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0712 880 441"
              className={line}
            />
          </label>
        </div>
        <label className="mt-8 block text-sm text-secondary">
          Email
          <input
            data-field="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="daniel@email.com"
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Where you live
          <input
            data-field="place"
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder="Mwanza"
            className={line}
          />
        </label>

        <p className="mt-10 font-heading text-lg font-medium text-heading">
          Focus area
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {programs.map((program) => (
            <button
              key={program.slug}
              type="button"
              data-pill="area"
              data-value={program.title}
              onClick={() => setArea(program.title)}
              className={pill(area === program.title)}
            >
              {program.title}
            </button>
          ))}
        </div>

        <p className="mt-8 text-sm leading-6 text-secondary">
          We use this only to reply to you.
        </p>
        <button
          type="button"
          className="mt-6 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
        >
          Register
        </button>
      </div>

      <aside className="rise lg:sticky lg:top-28" data-d="1">
        <p className="font-heading text-lg font-medium text-heading">
          Your note
        </p>
        <p data-out="name" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Name
        </p>
        <p data-out="phone" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Phone
        </p>
        <p data-out="email" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Email
        </p>
        <p data-out="place" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Place
        </p>
        <p data-out="area" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Focus area
        </p>
        <p className="mt-8 text-sm leading-6 text-secondary">
          We read every note and reply by phone or email.
        </p>
        <p className="mt-8 border-t border-line pt-4 text-sm text-secondary">
          Phone:{" "}
          <a
            href={phoneHref(contact.phone)}
            className="text-heading hover:text-primary"
          >
            {contact.phone}
          </a>
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm">
          <a
            href={emailHref(contact.email)}
            className="text-heading hover:text-primary"
          >
            {contact.email}
          </a>
        </p>
      </aside>
    </div>
  );
}
