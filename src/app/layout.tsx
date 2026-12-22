import type { Metadata, Viewport } from "next";
import "@fontsource-variable/familjen-grotesk";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { profile } from "@/content/profile";

const title = `${profile.name}, AI Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description: profile.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Vivek Sharma. I build LLM agents that have to show their evidence." }],
  },
  twitter: { card: "summary_large_image", title, description: profile.description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#073826" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
