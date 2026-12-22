import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign up | YONA Foundation",
  description: "Create an account to update the YONA Foundation website.",
};

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

// Sign-up screen only. It does not save an account yet.
export default function AdminSignupPage() {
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
          <form className="rise">
            <label className="block text-sm text-secondary">
              Name
              <input
                type="text"
                placeholder="Your name"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Email
              <input
                type="email"
                placeholder="hello@yonafoundation.or.tz"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Password
              <input
                type="password"
                placeholder="Your password"
                className={line}
              />
            </label>
            <label className="mt-8 block text-sm text-secondary">
              Confirm password
              <input
                type="password"
                placeholder="Type the password again"
                className={line}
              />
            </label>
            <button
              type="button"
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
