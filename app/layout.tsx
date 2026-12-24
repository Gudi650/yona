import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { getContact } from "@/lib/contact";

// Space Grotesk is for headings. Inter is for everything else.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "YONA",
  description:
    "A youth-centered non-profit in Tanzania. We nurture informed, innovative, and responsible youth.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const contact = await getContact();

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-full font-sans text-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script src="/rise.js?v=1" defer />
        <script src="/back-to-top.js?v=1" defer />
        <script src="/form-live.js?v=1" defer />
        <script src="/menu.js?v=1" defer />
        <script src="/admin-image.js?v=1" defer />
        <script src="/admin-file.js?v=2" defer />
        <script src="/impact-count.js?v=7" defer />
        <script src="/gallery.js?v=1" defer />
        <Header />
        {children}
        <Footer contact={contact} />
        <BackToTop />
      </body>
    </html>
  );
}
