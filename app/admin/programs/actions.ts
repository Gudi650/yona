"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { query } from "@/lib/db";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function supportsFrom(formData: FormData) {
  return formData
    .getAll("supports")
    .map((item) => String(item).trim())
    .filter(Boolean);
}

// Keep the two-line heading when the title has " & ".
function linesFrom(title: string) {
  const parts = title.split(" & ");
  if (parts.length === 2) return [parts[0], `& ${parts[1]}`];
  return [title];
}

function slugFrom(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "program";
}

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 2;
  while (true) {
    const found = await query("SELECT 1 FROM programs WHERE slug = $1", [slug]);
    if (!found.rowCount) return slug;
    slug = `${base}-${n}`;
    n += 1;
  }
}

function readFields(formData: FormData) {
  return {
    title: text(formData, "title"),
    text: text(formData, "text"),
    supports: supportsFrom(formData),
    who: text(formData, "who"),
    how: text(formData, "how"),
  };
}

function missing(fields: ReturnType<typeof readFields>) {
  return (
    !fields.title ||
    !fields.text ||
    !fields.supports.length ||
    !fields.who ||
    !fields.how
  );
}

// Save the words for one program. The photo stays as it is.
export async function saveProgram(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  const fields = readFields(formData);

  if (!slug) redirect("/admin/programs");
  if (missing(fields)) {
    redirect(`/admin/programs/${slug}?error=missing`);
  }

  await query(
    `UPDATE programs
     SET title = $1, lines = $2, text = $3, supports = $4, who = $5, how = $6
     WHERE slug = $7`,
    [
      fields.title,
      linesFrom(fields.title),
      fields.text,
      fields.supports,
      fields.who,
      fields.how,
      slug,
    ],
  );

  updateTag("programs");
  redirect(`/admin/programs/${slug}?saved=1`);
}

// Add a program at the end of the list.
export async function addProgram(formData: FormData) {
  await verifySession();

  const fields = readFields(formData);
  if (missing(fields)) {
    redirect("/admin/programs/new?error=missing");
  }

  const last = await query(
    "SELECT COALESCE(MAX(sort_order), 0) AS last FROM programs",
  );
  const sortOrder = Number(last.rows[0].last) + 1;
  const number = String(sortOrder).padStart(2, "0");
  const slug = await uniqueSlug(slugFrom(fields.title));

  await query(
    `INSERT INTO programs
      (slug, number, title, lines, text, supports, who, how, photo, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      slug,
      number,
      fields.title,
      linesFrom(fields.title),
      fields.text,
      fields.supports,
      fields.who,
      fields.how,
      "/images/classroom.jpg",
      sortOrder,
    ],
  );

  updateTag("programs");
  redirect("/admin/programs");
}

// Delete one program, then return to the list.
export async function removeProgram(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/programs");

  await query("DELETE FROM programs WHERE slug = $1", [slug]);
  updateTag("programs");
  redirect("/admin/programs");
}
