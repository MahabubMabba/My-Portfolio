import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahabub Hasan | Full Stack Developer",
  description:
    "Mahabub Hasan is a full stack developer crafting digital experiences in Bangladesh.",
  metadataBase: new URL("https://myportfolio-git-main-mm-5d9d.vercel.app"),
  openGraph: {
    title: "Mahabub Hasan | Full Stack Developer",
    description:
      "Mahabub Hasan is a full stack developer crafting digital experiences in Bangladesh.",
    url: "https://myportfolio-git-main-mm-5d9d.vercel.app",
    siteName: "Mahabub Hasan Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mahabub Hasan — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahabub Hasan | Full Stack Developer",
    description:
      "Mahabub Hasan is a full stack developer crafting digital experiences in Bangladesh.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
