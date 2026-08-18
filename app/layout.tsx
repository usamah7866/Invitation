import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://ammar-khaula-nikkah.sites.openai.com"),
  title: "Ammar & Khaula · Nikkah Invitation",
  description: "Join Ammar Khan and Khaula Habib as they celebrate their Nikkah on 4 September 2026 in Lahore.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Ammar & Khaula · Nikkah",
    description: "4 September 2026 · Lahore, Pakistan",
    type: "website",
    images: [{ url: "/og-light.png", width: 1744, height: 913, alt: "Ammar and Khaula's Nikkah invitation" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-light.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
