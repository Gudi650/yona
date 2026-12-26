import { cacheTag } from "next/cache";
import { query } from "@/lib/db";
import { reports as siteReports } from "@/lib/site";

export type Report = {
  slug: string;
  name: string;
  year: string;
  file: string | null;
};

// Read every report. Cached until admin Save, Add, or Remove updates it.
export async function getReports(): Promise<Report[]> {
  "use cache";
  cacheTag("reports");

  try {
    const result = await query(
      `SELECT slug, name, year, file
       FROM reports
       ORDER BY sort_order, id`,
    );
    if (!result.rows.length) return fromSite();
    return result.rows;
  } catch {
    return fromSite();
  }
}

export async function getReport(slug: string) {
  const reports = await getReports();
  return reports.find((report) => report.slug === slug);
}

function fromSite(): Report[] {
  return siteReports.map((report) => ({
    ...report,
    file: null,
  }));
}
