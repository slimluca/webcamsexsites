import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import DirectorySidebars from "@/components/DirectorySidebars";
import { categories } from "@/lib/categories";
import { buildMetadata, siteName } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Live Sex Cam Directory",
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
        <meta name="msvalidate.01" content="9A962A6CE5D7DEECD66EBF92D3026B2F" />
      </head>
      <body
        className="antialiased"
      >
        <div className="site-edge-glow" aria-hidden="true" />
        <AgeGate />
        <Header />
        <div className="directory-shell">
          <DirectorySidebars categories={categories.map(({ slug, name, tag }) => ({ slug, name, tag }))} />
          <main className="min-w-0 min-h-[70vh]">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
