"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// The application form. Submit does not send anything yet.
export function VolunteerForm() {
  const [name, setName] = useState("Neema Charles");
  const [phone, setPhone] = useState("0754 112 340");
  const [email, setEmail] = useState("neema@email.com");
  const [place, setPlace] = useState("Kinondoni, Dar es Salaam");
  const [help, setHelp] = useState("Mentor, trainer, or organizer");
  const [message, setMessage] = useState("I can help with Saturday sessions");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none focus:border-primary";

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <label className="block text-sm text-secondary">
          Full name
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
          Where you are based
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          How you can help
          <input
            value={help}
            onChange={(event) => setHelp(event.target.value)}
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Message
          <textarea
            value={message}
            rows={3}
            onChange={(event) => setMessage(event.target.value)}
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
          Submit application
        </button>
      </div>

      <aside className="lg:sticky lg:top-28">
        <p className="font-heading text-lg font-medium text-heading">
          Before you apply
        </p>
        <p className="mt-4 max-w-xs leading-7 text-secondary">
          Mentors, trainers, and organizers are all needed.
        </p>
        <p className="mt-8 border-t border-line pt-4 text-sm text-secondary">
          Phone:{" "}
          <a href={site.phoneHref} className="text-heading hover:text-primary">
            {site.phone}
          </a>
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Instagram:{" "}
          <a
            href={site.instagramHref}
            className="text-heading hover:text-primary"
          >
            {site.instagram}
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
