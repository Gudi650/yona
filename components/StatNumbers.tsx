import { stats } from "@/lib/site";

// The four impact figures. public/impact-count.js counts them in the browser.
export function StatNumbers({ className }: { className: string }) {
  return (
    <>
      <ul id="impact-stats" className={className}>
        {stats.map((stat) => (
          <li key={stat.label} className="border-t border-line pt-6">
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
      <script src="/impact-count.js?v=6" defer />
    </>
  );
}
