import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loading | YONA Foundation",
};

// Preview of the loading screen. Not wired as a loader yet.
export default function LoaderPage() {
  return (
    <main className="fixed inset-0 z-[100] flex items-center justify-center bg-soft">
      <div className="text-center">
        <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
          {/* Thin ring turns slowly around the mark. */}
          <span className="loader-ring absolute inset-0 rounded-full border border-line border-t-primary" />
          <div className="loader-blink">
            <p className="font-heading text-4xl font-bold tracking-wide text-primary">
              YONA
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-accent">
              FOUNDATION
            </p>
          </div>
        </div>
        <p className="loader-fade mt-6 text-sm text-secondary">Loading</p>
      </div>
    </main>
  );
}
