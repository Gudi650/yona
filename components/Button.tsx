import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  // "fill" is the solid teal button. "outline" is the white button with a teal edge.
  // "light" is the white pill that sits on the teal band.
  kind?: "fill" | "outline" | "light";
};

// One button style, used everywhere, so the pills always match.
export function Button({ href, children, kind = "fill" }: ButtonProps) {
  const colors = {
    fill: "bg-primary text-white hover:bg-heading",
    outline: "border border-primary bg-white text-primary hover:bg-soft",
    light: "bg-white text-ink hover:bg-soft",
  }[kind];

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium ${colors}`}
    >
      {children}
    </Link>
  );
}
