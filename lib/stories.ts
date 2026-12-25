import { cacheTag } from "next/cache";
import { query } from "@/lib/db";
import { stories as siteStories } from "@/lib/site";

export type Story = {
  slug: string;
  title: string;
  date: string;
  place: string | null;
  text: string;
  body: string;
  photo: string;
};

const photoFallback =
  "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80";

// Read every story. Cached until admin Save, Add, or Remove updates it.
export async function getStories(): Promise<Story[]> {
  "use cache";
  cacheTag("stories");

  try {
    const result = await query(
      `SELECT slug, title, date, place, text, body, photo
       FROM stories
       ORDER BY sort_order, id`,
    );
    if (!result.rows.length) return fromSite();
    return result.rows.map(fromRow);
  } catch {
    return fromSite();
  }
}

export async function getStory(slug: string) {
  const stories = await getStories();
  return stories.find((story) => story.slug === slug);
}

function fromRow(row: Story): Story {
  return {
    ...row,
    photo: row.photo || photoFallback,
  };
}

function fromSite(): Story[] {
  return siteStories.map((story) => ({
    ...story,
    place: story.place ?? null,
  }));
}
