import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Review the terms for using WebcamSexSites.com, including changing live listings, adult-only access, provider links and platform-controlled room features.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">Terms of Use</h1>
      <h2 className="text-xl font-bold text-foreground">Eligibility and directory use</h2>
      <p>WebcamSexSites.com is an adult directory. Use it only if you are at least 18 years old and meet any higher age requirement that applies where you are located. The homepage and category pages help adults find listings supplied by third-party services. Choose a category, platform or channel name to find a room, then read the destination’s own rules before signing in or interacting.</p>
      <p>Live results can change between searches or while you are opening a link. A listing may become unavailable because the performer ended the stream, changed its tags or because the provider applies an access restriction. Titles, thumbnails and tags are browsing aids. Follow the source link if you want to check a room’s current description or learn whether it is open.</p>
      <h2 className="text-xl font-bold text-foreground">Third-party accounts, applications and payments</h2>
      <p>The hosting platform manages access to its rooms, account registration and any purchases made there. Review its current terms, prices and room rules before agreeing to a charge. For billing questions, contact the provider that processed the payment. For questions about chat restrictions or an account decision, use the support or reporting tools on that platform.</p>
      <p>The Become a Model page links to external applications. Each platform decides which documents it requires, whether to approve an account and how it handles creator payments. Use the platform’s application process to send any documents it requests. This directory does not approve accounts or set broadcaster earnings.</p>
      <h2 className="text-xl font-bold text-foreground">Affiliate links</h2>
      <p>Some links are tracked referrals. This site may receive a commission if a referral meets the partner’s conditions. Read the affiliate disclosure for details on how the viewer and creator links are used.</p>
      {/* Owner review before publishing: confirm operator identity, contact details, and any jurisdiction-specific terms. */}
    </article>
  );
}
