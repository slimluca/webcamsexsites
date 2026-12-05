import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for WebcamSexSites.com — what data we collect and how affiliate cookies work.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">Privacy Policy</h1>
      <p>Last updated: December 5, 2026</p>
      <p>
        WebcamSexSites.com is an informational directory of live adult webcam platforms. We respect your privacy and collect only the minimum information needed to operate the site.
      </p>
      <h2 className="text-xl font-bold text-foreground">Age confirmation</h2>
      <p>
        The age gate stores your confirmation locally in your browser (typically localStorage or a cookie). We do not transmit this confirmation to our servers.
      </p>
      <h2 className="text-xl font-bold text-foreground">Analytics and logs</h2>
      <p>
        We may collect basic technical data such as pages visited, device type, browser, and approximate location derived from IP address. This is used only to understand how the site is used and to improve performance. We do not sell personal information.
      </p>
      <h2 className="text-xl font-bold text-foreground">Affiliate links and cookies</h2>
      <p>
        When you click an affiliate link (for example to Chaturbate or BongaCams), the destination platform may set its own cookies. Those cookies are governed by the platform’s privacy policy, not ours. We do not control third-party cookies.
      </p>
      <h2 className="text-xl font-bold text-foreground">Contact</h2>
      <p>
        For privacy-related questions, contact the site operator through the details provided on the about or contact section of the site (replace with a real address before production use if none is listed).
      </p>
    </article>
  );
}
