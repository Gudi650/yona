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

  const shown =
    amount === "Other" ? (other ? `TZS ${other}` : "Other") : `TZS ${amount}`;

  return (
    <div className="grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
          Amount
        </p>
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
            className="mt-4 w-full max-w-xs border-b border-line bg-transparent py-2 text-heading outline-none"
          />
        ) : null}

        <p className="mt-10 text-xs font-semibold tracking-[0.14em] text-label uppercase">
          How you would like to give
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {giftMethods.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setMethod(choice)}
              className={`rounded-full px-4 py-2 text-sm ${
                method === choice
                  ? "bg-primary text-white"
                  : "border border-line text-heading hover:border-primary"
              }`}
            >
              {choice}
            </button>
          ))}
        </div>

        <label className="mt-10 block">
          <span className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
            Full name
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none"
          />
        </label>
        <label className="mt-8 block">
          <span className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
            Phone
          </span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none"
          />
        </label>
        <p className="mt-8 text-sm leading-6 text-secondary">
          You confirm the payment on your phone.
        </p>
      </div>

      <div className="border-t border-line pt-6">
        <p className="text-xs font-semibold tracking-[0.14em] text-label uppercase">
          Your gift
        </p>
        <p className="mt-4 font-heading text-4xl font-medium text-heading">
          {shown}
        </p>
        <p className="mt-6 text-secondary">Method: {method}</p>
        <p className="mt-3 text-heading">{name}</p>
        <p className="mt-1 text-secondary">{phone}</p>
        {/* Payment is not connected yet, so this button does nothing. */}
        <button
          type="button"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-heading"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
