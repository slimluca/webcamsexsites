import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description: "See how referral links on WebcamSexSites.com work, when this adult webcam directory may earn a commission and where tracked links appear.",
  path: "/affiliate-disclosure",
});

export default function DisclosurePage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">
        Affiliate Disclosure
      </h1>
      <h2 className="text-xl font-bold text-foreground">How referral links work</h2>
      <p>Some buttons and room links on WebcamSexSites.com use affiliate tracking. A click can identify this site as the source of the visit. The partner programme decides whether the referral is eligible for commission, which may depend on what happens after the click, such as registration or a purchase. We may be paid for qualifying referrals. The commission arrangement is between this site and the partner programme.</p>
      <p>We use links in two contexts. Viewer links can open a platform or room to watch. The Become a Model page has separate referral links for people who want to apply as broadcasters. The destination platform handles the application and sets the eligibility criteria. Using a referral link does not guarantee that an application will be accepted or that someone will earn money from broadcasting.</p>
      <h2 className="text-xl font-bold text-foreground">What to check before you click</h2>
      <p>For individual room cards, look at the platform name shown beside the channel. Once you open the room, check the destination’s own prices and terms before paying for any feature. This directory does not handle token balances, process charges or make refund decisions for the platforms it links to. If you have a question about a purchase, use the support options on the site that charged you.</p>
      <p>You can use the guides and category pages to compare platforms before deciding whether to visit a partner. This disclosure applies whenever you encounter a tracked link, including in a guide, a comparison table or the live directory. The outbound link can be tracked even when the page is describing limitations or suggesting that you compare services first.</p>
    </article>
  );
}
