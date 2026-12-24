"use client";

import { useState } from "react";
import type { Contact } from "@/lib/contact";
import {
  emailHref,
  instagramHref,
  mapSrc,
  phoneHref,
  whatsappHref,
} from "@/lib/site";

// The message form. Send does not send anything yet.
export function ContactForm({ contact }: { contact: Contact }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rise">
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block text-sm text-secondary">
            Full name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Amina Juma"
              className={line}
            />
          </label>
          <label className="block text-sm text-secondary">
            Phone
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0754 112 340"
              className={line}
            />
          </label>
        </div>
        <label className="mt-8 block text-sm text-secondary">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="amina@email.com"
            className={line}
          />
        </label>
        <label className="mt-8 block text-sm text-secondary">
          Message
          <textarea
            value={message}
            rows={4}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="I would like to visit a training"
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
          Send message
        </button>
      </div>

      <aside className="rise lg:sticky lg:top-28" data-d="1">
        <p className="font-heading text-lg font-medium text-heading">
          Reach us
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
        <p className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          WhatsApp:{" "}
          <a
            href={whatsappHref(contact.whatsapp)}
            className="text-heading hover:text-primary"
          >
            {contact.whatsapp}
          </a>
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          Instagram:{" "}
          <a
            href={instagramHref(contact.instagram)}
            className="text-heading hover:text-primary"
          >
            {contact.instagram}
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
        <p className="mt-6 border-t border-line pt-4 text-sm text-secondary">
          Office: <span className="text-heading">{contact.office}</span>
        </p>
        <iframe
          title="Office map"
          src={mapSrc(contact.office)}
          className="mt-4 h-56 w-full rounded-2xl border border-line"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </aside>
    </div>
  );
}
