import { cacheTag } from "next/cache";
import { query } from "@/lib/db";
import { stats as siteStats } from "@/lib/site";

export type Stat = {
  slug: string;
  number: string;
  label: string;
};

// Read every impact number. Cached until admin Save, Add, or Remove updates it.
export async function getNumbers(): Promise<Stat[]> {
  "use cache";
  cacheTag("numbers");

  try {
    const result = await query(
      `SELECT slug, number, label
       FROM numbers
       ORDER BY sort_order, id`,
    );
    if (!result.rows.length) return siteStats;
    return result.rows;
  } catch {
    return siteStats;
  }
}

export async function getNumber(slug: string) {
  const numbers = await getNumbers();
  return numbers.find((stat) => stat.slug === slug);
}
