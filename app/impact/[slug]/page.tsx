import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStories, getStory } from "@/lib/stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

// This page needs the story name from the URL before it can render.
export const instant = false;

// Builds one page per story in the database.
export async function generateStaticParams() {
  const stories = await getStories();
  if (!stories.length) return [{ slug: "saturday-at-the-laptop" }];
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);

  if (!story) {
    return { title: "Story | YONA Foundation" };
  }

  return {
    title: `${story.title} | YONA Foundation`,
    description: story.text,
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const stories = await getStories();
  const story = stories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  const others = stories.filter((item) => item.slug !== story.slug);
  const when = story.place ? `${story.date} · ${story.place}` : story.date;

  return (
    <main className="bg-white">
      <article className="mx-auto max-w-3xl px-6 py-14">
        <p className="text-sm text-secondary">
          <Link href="/" className="hover:text-heading">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link href="/impact" className="hover:text-heading">
            Impact
          </Link>
          <span className="px-2">/</span>
          Story
        </p>

        <div className="rise">
          <p className="mt-8 text-xs font-semibold tracking-[0.14em] text-label uppercase">
            Stories
          </p>
          <h1 className="mt-3 font-heading text-4xl font-medium tracking-tight text-heading md:text-5xl">
            {story.title}
          </h1>
          <p className="mt-4 text-sm text-secondary">{when}</p>
        </div>

        <img
          src={story.photo}
          alt=""
          className="rise mt-8 aspect-[16/10] w-full rounded-2xl object-cover"
          data-d="1"
        />
        <p className="rise mt-8 text-lg leading-8 text-secondary">{story.body}</p>

        <h2 className="mt-16 font-heading text-3xl font-medium tracking-tight text-heading">
          More stories
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {others.map((item, index) => (
            <li key={item.slug} data-d={String(index)} className="rise">
              <Link
                href={`/impact/${item.slug}`}
                className="block rounded-2xl bg-soft p-6 hover:bg-line"
              >
                <p className="font-heading text-lg font-medium text-heading">
                  {item.title}
                </p>
                <p className="mt-2 text-sm text-secondary">{item.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
