import "server-only";
import { cookies } from "next/headers";
import { decrypt, encrypt } from "@/lib/session-token";

const cookieName = "yona_session";
const week = 7 * 24 * 60 * 60 * 1000;

// Save a signed cookie after sign in or sign up.
export async function createSession(userId: number) {
  const expires = new Date(Date.now() + week);
  const session = await encrypt({ userId });
  const cookieStore = await cookies();

  cookieStore.set(cookieName, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires,
    sameSite: "lax",
    path: "/",
  });
}

// Read the current admin id from the cookie.
export async function getSession() {
  const cookieStore = await cookies();
  return decrypt(cookieStore.get(cookieName)?.value);
}

// Remove the cookie on sign out.
export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}
