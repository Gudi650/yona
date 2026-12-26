"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { query } from "@/lib/db";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function slugFrom(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "report";
}

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 2;
  while (true) {
    const found = await query("SELECT 1 FROM reports WHERE slug = $1", [slug]);
    if (!found.rowCount) return slug;
    slug = `${base}-${n}`;
    n += 1;
  }
}

function readFields(formData: FormData) {
  return {
    name: text(formData, "name"),
    year: text(formData, "year"),
  };
}

function missing(fields: ReturnType<typeof readFields>) {
  return !fields.name || !fields.year;
}

// Save the words for one report. The file stays as it is.
export async function saveReport(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  const fields = readFields(formData);

  if (!slug) redirect("/admin/reports");
  if (missing(fields)) {
    redirect(`/admin/reports/${slug}?error=missing`);
  }

  await query("UPDATE reports SET name = $1, year = $2 WHERE slug = $3", [
    fields.name,
    fields.year,
    slug,
  ]);

  updateTag("reports");
  redirect(`/admin/reports/${slug}?saved=1`);
}

// Add a report at the end of the list.
export async function addReport(formData: FormData) {
  await verifySession();

  const fields = readFields(formData);
  if (missing(fields)) {
    redirect("/admin/reports/new?error=missing");
  }

  const last = await query(
    "SELECT COALESCE(MAX(sort_order), 0) AS last FROM reports",
  );
  const sortOrder = Number(last.rows[0].last) + 1;
  const slug = await uniqueSlug(slugFrom(fields.name));

  await query(
    `INSERT INTO reports (slug, name, year, file, sort_order)
     VALUES ($1, $2, $3, $4, $5)`,
    [slug, fields.name, fields.year, null, sortOrder],
  );

  updateTag("reports");
  redirect("/admin/reports");
}

// Delete one report, then return to the list.
export async function removeReport(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/reports");

  await query("DELETE FROM reports WHERE slug = $1", [slug]);
  updateTag("reports");
  redirect("/admin/reports");
}
