import type { Metadata } from "next";
import Link from "next/link";
import { signUp } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Sign up | YONA Foundation",
  description: "Create an account to update the YONA Foundation website.",
};

// This page reads the error message from the URL.
export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

const errors: Record<string, string> = {
  missing: "Please fill in every field.",
  short: "Password must be at least 8 characters.",
  match: "The two passwords do not match.",
  taken: "That email already has an account.",
};

type AdminSignupPageProps = {
  searchParams: Promise<{ error?: string }>;
};

// Sign-up screen. The form saves a new admin account.
export default async function AdminSignupPage({
  searchParams,
}: AdminSignupPageProps) {
  const { error } = await searchParams;
  const message = error ? errors[error] : "";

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
            Sign up
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Sign up</h1>
          <p className="mt-5 max-w-md text-secondary">
            Create an account to update the YONA website.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-md px-6 py-16">
          <form action={signUp} className="rise">
            <label className="block text-sm text-secondary">
              Name
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Email
              <input
                type="email"
                name="email"
                placeholder="hello@yonafoundation.or.tz"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Password
              <input
                type="password"
                name="password"
                placeholder="Your password"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Confirm password
              <input
                type="password"
                name="confirm"
                placeholder="Type the password again"
                className={line}
              />
            </label>
            {message ? (
              <p className="mt-6 text-sm text-heading">{message}</p>
            ) : null}
            <button
              type="submit"
              className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Sign up
            </button>
            <p className="mt-6 text-sm text-secondary">
              Already have an account?{" "}
              <Link href="/admin" className="text-primary hover:text-heading">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
