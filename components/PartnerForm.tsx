"use client";

import { useState } from "react";
import type { Contact } from "@/lib/contact";
import { emailHref, partnerWays, phoneHref } from "@/lib/site";

// The inquiry form. Send does not send anything yet.
export function PartnerForm({ contact }: { contact: Contact }) {
  const [organization, setOrganization] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [way, setWay] = useState("");
  const [idea, setIdea] = useState("");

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
      data-live="partner"
      className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="rise">
        <label className="block text-sm text-secondary">
          Organization
          <input
            data-field="organization"
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            placeholder="Coastal Youth Network"
            className={line}
          />
        </label>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <label className="block text-sm text-secondary">
            Your name
            <input
              data-field="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Joseph Mwita"
              className={line}
            />
          </label>
          <label className="block text-sm text-secondary">
            Phone
            <input
              data-field="phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0754 220 118"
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
            placeholder="joseph@email.com"
            className={line}
          />
        </label>

        <p className="mt-10 font-heading text-lg font-medium text-heading">
          How would you like to partner?
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {partnerWays.map((choice) => (
            <button
              key={choice}
              type="button"
              data-pill="way"
              data-value={choice}
              onClick={() => setWay(choice)}
              className={pill(way === choice)}
            >
              {choice}
            </button>
          ))}
        </div>

        <label className="mt-10 block text-sm text-secondary">
          What do you have in mind?
          <textarea
            data-field="idea"
            value={idea}
            rows={4}
            onChange={(event) => setIdea(event.target.value)}
            placeholder="A shared training space in Mwanza"
            className={`${line} resize-none`}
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

      <aside className="rise lg:sticky lg:top-28" data-d="1">
        <p className="font-heading text-lg font-medium text-heading">
          Your note
        </p>
        <p data-out="organization" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Organization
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
        <p data-out="way" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          How you would like to partner
        </p>
        <p data-out="idea" className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Idea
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
