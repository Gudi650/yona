"use server";

import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { hashPassword, passwordMatches } from "@/lib/password";
import { createSession, deleteSession } from "@/lib/session";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

// Create an admin account, then open the dashboard.
export async function signUp(formData: FormData) {
  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const password = text(formData, "password");
  const confirm = text(formData, "confirm");

  if (!name || !email || !password) {
    redirect("/admin/signup?error=missing");
  }
  if (password.length < 8) {
    redirect("/admin/signup?error=short");
  }
  if (password !== confirm) {
    redirect("/admin/signup?error=match");
  }

  const existing = await query("SELECT id FROM admins WHERE email = $1", [
    email,
  ]);
  if (existing.rowCount) {
    redirect("/admin/signup?error=taken");
  }

  const passwordHash = await hashPassword(password);
  const created = await query(
    "INSERT INTO admins (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id",
    [name, email, passwordHash],
  );

  await createSession(created.rows[0].id);
  redirect("/admin/dashboard");
}

// Check email and password, then open the dashboard.
export async function signIn(formData: FormData) {
  const email = text(formData, "email").toLowerCase();
  const password = text(formData, "password");

  if (!email || !password) {
    redirect("/admin?error=missing");
  }

  const found = await query(
    "SELECT id, password_hash FROM admins WHERE email = $1",
    [email],
  );
  const admin = found.rows[0];

  if (!admin || !(await passwordMatches(password, admin.password_hash))) {
    redirect("/admin?error=wrong");
  }

  await createSession(admin.id);
  redirect("/admin/dashboard");
}

// End the session and return to Sign in.
export async function signOut() {
  await deleteSession();
  redirect("/admin");
}
