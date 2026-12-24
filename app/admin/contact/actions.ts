"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { query } from "@/lib/db";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

// Save phone, email, WhatsApp, Instagram, and office.
export async function saveContact(formData: FormData) {
  await verifySession();

  const phone = text(formData, "phone");
  const email = text(formData, "email");
  const whatsapp = text(formData, "whatsapp");
  const instagram = text(formData, "instagram");
  const office = text(formData, "office");

  if (!phone || !email || !whatsapp || !instagram || !office) {
    redirect("/admin/contact?error=missing");
  }

  await query(
    `UPDATE contact
     SET phone = $1, email = $2, whatsapp = $3, instagram = $4, office = $5
     WHERE id = 1`,
    [phone, email, whatsapp, instagram, office],
  );

  updateTag("contact");
  redirect("/admin/contact?saved=1");
}
