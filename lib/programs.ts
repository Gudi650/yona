import { cacheTag } from "next/cache";
import { query } from "@/lib/db";
import { programs as sitePrograms } from "@/lib/site";

export type Program = {
  slug: string;
  number: string;
  title: string;
  lines: string[];
  text: string;
  supports: string[];
  who: string;
  how: string;
  photo: string;
};

const photoFallback = "/images/classroom.jpg";

// Read every program. Cached until admin Save, Add, or Remove updates it.
export async function getPrograms(): Promise<Program[]> {
  "use cache";
  cacheTag("programs");

  try {
    const result = await query(
      `SELECT slug, number, title, lines, text, supports, who, how, photo
       FROM programs
       ORDER BY sort_order, id`,
    );
    if (!result.rows.length) return fromSite();
    return result.rows.map(fromRow);
  } catch {
    return fromSite();
  }
}

export async function getProgram(slug: string) {
  const programs = await getPrograms();
  return programs.find((program) => program.slug === slug);
}

// Short list for the homepage and the programs page.
export function focusAreasFrom(programs: Program[]) {
  return programs.map((program) => ({
    number: program.number,
    title: program.title,
    text: program.text,
    href: `/programs/${program.slug}`,
  }));
}

function fromRow(row: Program): Program {
  return {
    ...row,
    photo: row.photo || photoFallback,
  };
}

function fromSite(): Program[] {
  return sitePrograms.map((program) => ({
    ...program,
    photo: photoFallback,
  }));
}
