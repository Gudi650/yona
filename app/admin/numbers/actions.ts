"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { query } from "@/lib/db";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function slugFrom(label: string) {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "number";
}

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 2;
  while (true) {
    const found = await query("SELECT 1 FROM numbers WHERE slug = $1", [slug]);
    if (!found.rowCount) return slug;
    slug = `${base}-${n}`;
    n += 1;
  }
}

function readFields(formData: FormData) {
  return {
    number: text(formData, "number"),
    label: text(formData, "label"),
  };
}

function missing(fields: ReturnType<typeof readFields>) {
  return !fields.number || !fields.label;
}

// Save one impact number.
export async function saveNumber(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  const fields = readFields(formData);

  if (!slug) redirect("/admin/numbers");
  if (missing(fields)) {
    redirect(`/admin/numbers/${slug}?error=missing`);
  }

  await query(
    "UPDATE numbers SET number = $1, label = $2 WHERE slug = $3",
    [fields.number, fields.label, slug],
  );

  updateTag("numbers");
  redirect(`/admin/numbers/${slug}?saved=1`);
}

// Add a number at the end of the list.
export async function addNumber(formData: FormData) {
  await verifySession();

  const fields = readFields(formData);
  if (missing(fields)) {
    redirect("/admin/numbers/new?error=missing");
  }

  const last = await query(
    "SELECT COALESCE(MAX(sort_order), 0) AS last FROM numbers",
  );
  const sortOrder = Number(last.rows[0].last) + 1;
  const slug = await uniqueSlug(slugFrom(fields.label));

  await query(
    `INSERT INTO numbers (slug, number, label, sort_order)
     VALUES ($1, $2, $3, $4)`,
    [slug, fields.number, fields.label, sortOrder],
  );

  updateTag("numbers");
  redirect("/admin/numbers");
}

// Delete one number, then return to the list.
export async function removeNumber(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/numbers");

  await query("DELETE FROM numbers WHERE slug = $1", [slug]);
  updateTag("numbers");
  redirect("/admin/numbers");
}
