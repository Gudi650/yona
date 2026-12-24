import { Suspense } from "react";
import { headers } from "next/headers";
import { verifySession } from "@/lib/auth";

// Admin pages wait for the session cookie before they can render.
export const instant = false;

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") ?? "";
  const isAuthPage = path === "/admin" || path === "/admin/signup";

  if (!isAuthPage) {
    await verifySession();
  }

  return children;
}

// Sign in and Sign up stay open. Every other admin page needs a session.
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
