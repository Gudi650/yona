import { cacheTag } from "next/cache";
import { query } from "@/lib/db";
import { site } from "@/lib/site";

export type Contact = {
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  office: string;
};

// Read the contact row. Cached until admin Save updates it.
export async function getContact(): Promise<Contact> {
  "use cache";
  cacheTag("contact");

  try {
    const result = await query(
      "SELECT phone, email, whatsapp, instagram, office FROM contact WHERE id = 1",
    );
    return result.rows[0] ?? siteContact();
  } catch {
    return siteContact();
  }
}

function siteContact(): Contact {
  return {
    phone: site.phone,
    email: site.email,
    whatsapp: site.phone,
    instagram: site.instagram,
    office: site.office,
  };
}
