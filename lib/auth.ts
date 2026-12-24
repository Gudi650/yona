import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

// Send the visitor to Sign in if they are not logged in.
export const verifySession = cache(async () => {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/admin");
  }

  return { userId: session.userId };
});
