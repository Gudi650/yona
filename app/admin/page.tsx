import type { Metadata } from "next";
import Link from "next/link";
import { signIn } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Sign in | YONA Foundation",
  description: "Sign in to update the YONA Foundation website.",
};

// This page reads the error message from the URL.
export const instant = false;

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

const line =
  "mt-2 w-full border-b border-line bg-transparent py-2 text-heading outline-none placeholder:text-secondary/50 focus:border-primary";

const errors: Record<string, string> = {
  missing: "Please fill in email and password.",
  wrong: "Email or password is wrong.",
};

type AdminLoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

// Sign-in screen. The form checks the email and password.
export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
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
            Admin
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Sign in</h1>
          <p className="mt-5 max-w-md text-secondary">
            Update the words and details on the YONA website.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-md px-6 py-16">
          <form action={signIn} className="rise">
            <label className="block text-sm text-secondary">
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
            {message ? (
              <p className="mt-6 text-sm text-heading">{message}</p>
            ) : null}
            <button
              type="submit"
              className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Sign in
            </button>
            <p className="mt-6 text-sm text-secondary">
              New here?{" "}
              <Link href="/admin/signup" className="text-primary hover:text-heading">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
