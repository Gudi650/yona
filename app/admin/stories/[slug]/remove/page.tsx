import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { removeStory } from "@/app/admin/stories/actions";
import { getStories, getStory } from "@/lib/stories";

type RemoveStoryPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the story name from the URL before it can render.
export const instant = false;

export async function generateStaticParams() {
  const stories = await getStories();
  if (!stories.length) return [{ slug: "saturday-at-the-laptop" }];
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: RemoveStoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);

  if (!story) {
    return { title: "Remove story | Admin | YONA Foundation" };
  }

  return {
    title: `Remove ${story.title} | Admin | YONA Foundation`,
    description: `Remove ${story.title}.`,
  };
}

const sectionTitle =
  "font-heading text-4xl font-medium tracking-tight text-heading";

// Confirm screen. Remove deletes the story from the database.
export default async function RemoveStoryPage({
  params,
}: RemoveStoryPageProps) {
  const { slug } = await params;
  const story = await getStory(slug);

  if (!story) {
    notFound();
  }

  return (
    <main>
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-secondary">
            <Link href="/" className="hover:text-heading">
              Home
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin" className="hover:text-heading">
              Admin
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin/dashboard" className="hover:text-heading">
              Dashboard
            </Link>
            <span className="px-2">/</span>
            <Link href="/admin/stories" className="hover:text-heading">
              Stories
            </Link>
            <span className="px-2">/</span>
            Remove
          </p>
          <h1 className={`rise mt-8 ${sectionTitle}`}>Remove this story?</h1>
          <p className="mt-5 max-w-md text-secondary">{story.title}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="rise mx-auto flex max-w-2xl flex-wrap items-center gap-5 px-6 py-16">
          <form action={removeStory}>
            <input type="hidden" name="slug" value={story.slug} />
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-heading"
            >
              Remove
            </button>
          </form>
          <Link
            href="/admin/stories"
            className="text-sm text-secondary hover:text-heading"
          >
            Cancel
          </Link>
        </div>
      </section>
    </main>
  );
}
