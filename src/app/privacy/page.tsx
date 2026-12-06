import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Read privacy information for WebcamSexSites.com, including the age gate, live listing feeds and outbound referral links used by this adult directory.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
      <h1 className="text-3xl font-black text-foreground">Privacy Policy</h1>
      <h2 className="text-xl font-bold text-foreground">Age confirmation and browser storage</h2>
      <p>When you confirm you meet the site’s age requirement, the directory stores the confirmation in your browser’s local storage. That lets the same browser remember your choice when you return. The confirmation is a browser setting. It does not ask you to enter a date of birth or upload a document to this directory. If you clear this site’s stored data, change browser profiles or block local storage, you may see the age prompt again.</p>
      <p>You can manage this setting through your browser’s site data controls. Clearing the setting for WebcamSexSites.com does not affect information held by an external site. If you previously opened a provider link, that provider’s browser data can be managed separately in your browser.</p>
      <h2 className="text-xl font-bold text-foreground">Live listings and links to other sites</h2>
      <p>To request live listings, the directory sends its selected category, gender filter and page number to the site’s listings service. Channel-name filtering in the live directory is performed in the browser. A search entered through the site header can also appear in the address of the directory page. Avoid including confidential information in a search field or query.</p>
      <p>Where the site is configured to use visitor information supplied by its trusted proxy, the listings service uses an IP address to request Chaturbate results and country or region information to apply LiveJasmin availability rules. The provider links then take you to external websites. Those websites handle their own logins, registrations, billing and data collection. Review the destination’s privacy information before submitting an application, entering payment details or using account features.</p>
      <p>Some outbound links include referral tracking. Read the affiliate disclosure for an explanation of those links and the circumstances in which this site may earn a commission.</p>
      {/* Owner review before publishing: confirm contact details, production logging and retention, analytics, cookies, and applicable privacy rights. */}
    </article>
  );
}
