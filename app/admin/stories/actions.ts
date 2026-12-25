"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { query } from "@/lib/db";

const photoFallback =
  "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80";

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function slugFrom(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "story";
}

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 2;
  while (true) {
    const found = await query("SELECT 1 FROM stories WHERE slug = $1", [slug]);
    if (!found.rowCount) return slug;
    slug = `${base}-${n}`;
    n += 1;
  }
}

function readFields(formData: FormData) {
  const place = text(formData, "place");
  return {
    title: text(formData, "title"),
    date: text(formData, "date"),
    place: place || null,
    text: text(formData, "text"),
    body: text(formData, "body"),
  };
}

function missing(fields: ReturnType<typeof readFields>) {
  return !fields.title || !fields.date || !fields.text || !fields.body;
}

// Save the words for one story. The photo stays as it is.
export async function saveStory(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  const fields = readFields(formData);

  if (!slug) redirect("/admin/stories");
  if (missing(fields)) {
    redirect(`/admin/stories/${slug}?error=missing`);
  }

  await query(
    `UPDATE stories
     SET title = $1, date = $2, place = $3, text = $4, body = $5
     WHERE slug = $6`,
    [fields.title, fields.date, fields.place, fields.text, fields.body, slug],
  );

  updateTag("stories");
  redirect(`/admin/stories/${slug}?saved=1`);
}

// Add a story at the end of the list.
export async function addStory(formData: FormData) {
  await verifySession();

  const fields = readFields(formData);
  if (missing(fields)) {
    redirect("/admin/stories/new?error=missing");
  }

  const last = await query(
    "SELECT COALESCE(MAX(sort_order), 0) AS last FROM stories",
  );
  const sortOrder = Number(last.rows[0].last) + 1;
  const slug = await uniqueSlug(slugFrom(fields.title));

  await query(
    `INSERT INTO stories
      (slug, title, date, place, text, body, photo, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      slug,
      fields.title,
      fields.date,
      fields.place,
      fields.text,
      fields.body,
      photoFallback,
      sortOrder,
    ],
  );

  updateTag("stories");
  redirect("/admin/stories");
}

// Delete one story, then return to the list.
export async function removeStory(formData: FormData) {
  await verifySession();

  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/stories");

  await query("DELETE FROM stories WHERE slug = $1", [slug]);
  updateTag("stories");
  redirect("/admin/stories");
}
