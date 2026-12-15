import type { Metadata } from "next";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Become a Webcam Model",
  description:
    "Find official webcam model sign-up links for Chaturbate, BongaCams and LiveJasmin. Review each adult platform’s eligibility rules before applying.",
  path: "/become-a-model",
});

const platforms = [
  {
    name: "Chaturbate" as const,
    summary:
      "Create a Chaturbate account, then complete broadcaster registration and identity verification before streaming.",
    href: "https://chaturbate.com/in/?tour=NwNd&campaign=LnrJ2&track=default",
    label: "Start Chaturbate registration",
  },
  {
    name: "BongaCams" as const,
    summary:
      "Apply to join BongaCams as a model. Review the platform’s current eligibility, identity checks and creator terms before applying.",
    href: "https://bongacash.com/model-ref?c=777510",
    label: "Register with BongaCams",
  },
  {
    name: "LiveJasmin" as const,
    summary:
      "Apply through LiveJasmin’s creator sign-up page. The platform will guide you through its eligibility and verification steps.",
    href: "https://ctwmsg.com/?siteId=npc&pageName=signup&prm[refererid]=affil28",
    label: "Apply to LiveJasmin",
  },
];

export default function BecomeAModelPage() {
  return (
    <div className="space-y-8">
      <section className="live-panel directory-editorial">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-sky-300">
          Creator resources
        </p>
        <h1 className="directory-title">Become a webcam model</h1>
        <p className="directory-intro mt-3 max-w-3xl leading-relaxed">
          Compare creator registration links for Chaturbate,
          BongaCams and LiveJasmin. Each platform manages its own applications,
          identity checks, payment terms and creator support, so review its
          current requirements before you register.
        </p>
      </section>

      <section aria-label="Model sign-up links" className="grid gap-4">
        {platforms.map((platform) => (
          <article key={platform.name} className="live-panel">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <PlatformLogo name={platform.name} />
                  <h2 className="text-xl font-bold">{platform.name}</h2>
                  
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {platform.summary}
                </p>
              </div>
              <a
                href={platform.href}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="live-chip inline-flex shrink-0 items-center justify-center text-center font-semibold"
              >
                {platform.label} <span aria-hidden="true" className="ml-2">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="live-panel directory-editorial space-y-3">
        <h2>Before you apply</h2>
        <p>
          These services are for adults. You must meet the legal age requirement
          where you live and complete the platform’s identity and age checks.
          Never submit identity documents through an unofficial intermediary;
          use only the platform’s own secure registration process.
        </p>
        <p>
          WebcamSexSites.com may receive a referral commission when you use
          certain links. This does not change the platform’s eligibility rules,
          registration decisions or payment terms. Read the platform agreement
          carefully and contact its support team for questions about creator
          accounts.
        </p>
        <p>Browse live channels on the <Link href="/cams" className="text-sky-300 underline">directory</Link>.</p>
      </section>
      <section className="live-panel directory-editorial space-y-3">
        <h2>Prepare before applying to a webcam platform</h2>
        <p>Use the registration link for the platform you wish to apply to. Check the destination and read its broadcaster requirements before starting the application. Age and identity checks can require sensitive documents, so confirm where the platform expects you to submit them. This directory links to application destinations and does not process identity documents or approve broadcaster accounts.</p>
        <p>Think about how you want to present yourself publicly before filling out an account profile. Choose a public account name that does not reveal private information you want to keep separate. Check what the platform displays to visitors and what remains part of the private application. Read its account controls before publishing profile details or linking another social account. If anything is unclear, ask the platform’s broadcaster support team.</p>
        <p>Compare the creator agreement on each service. Look for information about fees, payout eligibility, the balance required for payment and the methods available to you. If you expect to broadcast with another adult, check the platform rules for adding and verifying additional people before you stream together. Conditions, documents and payout choices can vary. Do not make plans on the assumption that an application will be approved or any particular income will follow.</p>
        <p>Before your first broadcast, review the tools the platform gives you for managing chat, setting boundaries and reporting problems. Check how to update your availability and what options exist for controlling who can view the room. These decisions belong to the platform and the broadcaster. Use the signup links above to open the official application you want to review.</p>
      </section>
    </div>
  );
}

