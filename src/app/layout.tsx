import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import { buildMetadata, siteName } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Best Webcam Sex Sites 2026 — Reviews & Comparisons",
    path: "/",
  }),
  metadataBase: new URL("https://webcamsexsites.com"),
  applicationName: siteName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="rating" content="adult" />
        <meta name="RATING" content="RTA-ACCT-000047-RTA" />
      </head>
      <body
        className="antialiased"
      >
        <AgeGate />
        <Header />
        <div className="directory-shell">
          <nav aria-label="Directory" className="directory-nav live-panel">
            <Link href="/">Home</Link>
            <Link href="/cams">Live now &amp; categories</Link>
            <Link href="/cams/hd">HD</Link>
            <Link href="/cams/new">New</Link>
            <Link href="/best-webcam-sites">Compare platforms</Link>
          </nav>
          <main className="min-w-0 min-h-[70vh]">{children}</main>
          <aside className="directory-nav directory-aside live-panel" aria-label="Platform guides">
            <strong>Browse platforms</strong>
            <Link href="/chaturbate-review">Chaturbate</Link>
            <Link href="/bongacams-review">BongaCams</Link>
            <Link href="/cams">LiveJasmin listings</Link>
            <div className="glass-orb" aria-hidden="true"><i /><b /></div>
          </aside>
        </div>
        <Footer />
      </body>
    </html>
  );
}
