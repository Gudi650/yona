import type { Stat } from "@/lib/numbers";

// The impact figures. public/impact-count.js counts them in the browser.
export function StatNumbers({
  className,
  stats,
}: {
  className: string;
  stats: Stat[];
}) {
  return (
    <ul className={`impact-stats ${className}`}>
      {stats.map((stat) => (
        <li key={stat.slug} className="border-t border-line pt-6">
          <p
            suppressHydrationWarning
            data-count={stat.number.replace(/,/g, "")}
            data-group={stat.number.includes(",") ? "1" : undefined}
            className="font-heading text-4xl font-medium text-heading md:text-5xl"
          >
            0
          </p>
          <p className="mt-3 text-sm text-label">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
