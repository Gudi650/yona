"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// The inquiry form. Send does not send anything yet.
export function PartnerForm() {
  const [organization, setOrganization] = useState("Coastal Youth Network");
  const [name, setName] = useState("Joseph Mwita");
  const [phone, setPhone] = useState("0754 220 118");
  const [email, setEmail] = useState("joseph@email.com");
  const [idea, setIdea] = useState("A shared training space in Mwanza");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none focus:border-primary";

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <label className="block text-sm text-secondary">
          Organization
          <input
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Your name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Phone
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          What do you have in mind?
          <input
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            className={line}
          />
        </label>
        <p className="mt-8 text-sm leading-6 text-secondary">
          We use this only to reply to you.
        </p>
        <button
          type="button"
          className="mt-6 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
        >
          Send inquiry
        </button>
      </div>

      <aside className="lg:sticky lg:top-28">
        <p className="font-heading text-lg font-medium text-heading">
          Partnerships
        </p>
        <p className="mt-4 max-w-xs leading-7 text-secondary">
          Local, national, and global partners are welcome.
        </p>
        <p className="mt-8 border-t border-line pt-4 text-sm text-secondary">
          Phone:{" "}
          <a href={site.phoneHref} className="text-heading hover:text-primary">
            {site.phone}
          </a>
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm">
          <a href={site.emailHref} className="text-heading hover:text-primary">
            {site.email}
          </a>
        </p>
      </aside>
    </div>
  );
}
