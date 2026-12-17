"use client";

import { useState } from "react";
import { giftAmounts, giftMethods } from "@/lib/site";

// The gift form. Picking an amount or a method only updates the summary.
export function DonateForm() {
  const [amount, setAmount] = useState("25,000");
  const [other, setOther] = useState("");
  const [method, setMethod] = useState("M-Pesa");
  const [name, setName] = useState("Amina Juma");
  const [phone, setPhone] = useState("0754 112 340");
  const [email, setEmail] = useState("amina@email.com");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none focus:border-primary";

  const shown =
    amount === "Other" ? (other ? `TZS ${other}` : "Other") : `TZS ${amount}`;

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="font-heading text-lg font-medium text-heading">Amount</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {giftAmounts.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setAmount(choice)}
              className={`rounded-full px-4 py-2 text-sm ${
                amount === choice
                  ? "bg-primary text-white"
                  : "border border-line text-heading hover:border-primary"
              }`}
            >
              {choice === "Other" ? "Other" : `TZS ${choice}`}
            </button>
          ))}
        </div>
        {amount === "Other" ? (
          <input
            value={other}
            onChange={(event) => setOther(event.target.value)}
            placeholder="Type an amount"
            className={`max-w-xs ${line}`}
          />
        ) : null}

        <p className="mt-12 font-heading text-lg font-medium text-heading">
          How you would like to give
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {giftMethods.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setMethod(choice)}
              className={`rounded-xl border px-4 py-4 text-left text-sm ${
                method === choice
                  ? "border-primary text-primary"
                  : "border-line text-heading hover:border-primary"
              }`}
            >
              {choice}
            </button>
          ))}
        </div>

        <label className="mt-12 block text-sm text-secondary">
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
        <p className="mt-8 text-sm leading-6 text-secondary">
          You confirm the payment on your phone.
          <br />
          M-Pesa, Tigo Pesa, Airtel Money, or card.
        </p>
      </div>

      <aside className="lg:sticky lg:top-28">
        <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
          Your gift
        </p>
        <p className="mt-4 font-heading text-4xl font-medium text-heading">
          {shown}
        </p>
        <p className="mt-8 border-t border-line pt-4 text-sm text-secondary">
          Method: {method}
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm text-heading">
          {name}
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          {phone}
        </p>
        <p className="mt-4 border-t border-line pt-4 text-sm text-secondary">
          {email}
        </p>
        {/* Payment is not connected yet, so this button does nothing. */}
        <button
          type="button"
          className="mt-8 w-full rounded-full bg-primary py-3 text-sm font-medium text-white hover:bg-heading"
        >
          Continue
        </button>
      </aside>
    </div>
  );
}
