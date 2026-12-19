"use client";

import { useState } from "react";
import { giftAmounts, giftMethods } from "@/lib/site";

// The gift form. Picking an amount or a method only updates the summary.
export function DonateForm() {
  const [amount, setAmount] = useState("25,000");
  const [other, setOther] = useState("");
  const [method, setMethod] = useState("M-Pesa");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // The line turns teal while the field is in use.
  const line =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

  const shown =
    amount === "Other" ? (other ? `TZS ${other}` : "Other") : `TZS ${amount}`;

  function pill(selected: boolean) {
    return `rounded-full px-4 py-2 text-sm ${
      selected
        ? "is-on bg-primary text-white"
        : "border border-line text-heading hover:border-primary"
    }`;
  }

  return (
    <div
      data-live="donate"
      className="grid items-start gap-16 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="rise">
        <p className="font-heading text-lg font-medium text-heading">Amount</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {giftAmounts.map((choice) => (
            <button
              key={choice}
              type="button"
              data-pill="amount"
              data-value={choice}
              onClick={() => setAmount(choice)}
              className={pill(amount === choice)}
            >
              {choice === "Other" ? "Other" : `TZS ${choice}`}
            </button>
          ))}
        </div>
        <input
          data-field="other"
          hidden={amount !== "Other"}
          value={other}
          onChange={(event) => setOther(event.target.value)}
          placeholder="Type an amount"
          className={`max-w-xs ${line}`}
        />

        <p className="mt-10 font-heading text-lg font-medium text-heading">
          How you would like to give
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {giftMethods.map((choice) => (
            <button
              key={choice}
              type="button"
              data-pill="method"
              data-value={choice}
              onClick={() => setMethod(choice)}
              className={pill(method === choice)}
            >
              {choice}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <label className="block text-sm text-secondary">
            Full name
            <input
              data-field="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Amina Juma"
              className={line}
            />
          </label>
          <label className="block text-sm text-secondary">
            Phone
            <input
              data-field="phone"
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
            data-field="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="amina@email.com"
            className={line}
          />
        </label>

        {/* Payment is not connected yet, so this button does nothing. */}
        <button
          type="button"
          className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
        >
          Continue
        </button>
      </div>

      <aside className="rise lg:sticky lg:top-28" data-d="1">
        <p className="font-heading text-lg font-medium text-heading">
          Your gift
        </p>
        <p
          data-out="amount"
          className="mt-4 font-heading text-4xl font-medium text-heading"
        >
          {shown}
        </p>
        <p
          data-out="method"
          className="mt-8 border-t border-line pt-4 text-sm text-secondary"
        >
          Method: {method}
        </p>
        <p
          data-out="name"
          className={`mt-4 border-t border-line pt-4 text-sm ${
            name ? "text-heading" : "text-secondary"
          }`}
        >
          {name || "Name"}
        </p>
        <p
          data-out="phone"
          className="mt-4 border-t border-line pt-4 text-sm text-secondary"
        >
          {phone || "Phone"}
        </p>
        <p
          data-out="email"
          className="mt-4 border-t border-line pt-4 text-sm text-secondary"
        >
          {email || "Email"}
        </p>
        <p className="mt-6 text-sm leading-6 text-secondary">
          You confirm the payment on your phone.
        </p>
      </aside>
    </div>
  );
}
