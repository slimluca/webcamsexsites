import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Become a Webcam Model — Official Chaturbate, BongaCams & LiveJasmin Sign-Up",
  description:
    "Official model registration links for Chaturbate, BongaCams and LiveJasmin. Compare creator sign-up, identity checks and support. Platforms control all applications and terms.",
  path: "/become-a-model",
});

export default function BecomeAModelPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Creator resources
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Become a webcam model
        </h1>
        <p className="text-muted">
          Compare official creator registration links for Chaturbate, BongaCams and LiveJasmin. Each platform manages its own applications, eligibility checks, identity verification, payment terms and creator support. Review the current requirements on the platform itself before you apply.
        </p>
      </header>

      <section className="space-y-6">
        <div className="rounded-2xl border border-card-border bg-card p-6">
          <h2 className="mb-2 text-xl font-bold">Chaturbate</h2>
          <p className="mb-4 text-sm text-muted">
            Create a Chaturbate account, then complete broadcaster registration and identity verification before streaming. The platform controls eligibility and approval.
          </p>
          <a
            href="https://chaturbate.com/in/?tour=NwNd&campaign=LnrJ2&track=default"
            className="inline-block rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
            rel="sponsored nofollow"
          >
            Start Chaturbate registration
          </a>
          <p className="mt-3 text-xs text-muted">
            Affiliate link. WebcamSexSites.com may receive a referral commission. This does not affect eligibility or terms.
          </p>
        </div>

        <div className="rounded-2xl border border-card-border bg-card p-6">
          <h2 className="mb-2 text-xl font-bold">BongaCams</h2>
          <p className="mb-4 text-sm text-muted">
            Use this referral registration link to apply to join BongaCams as a model. Review the platform’s current eligibility, identity checks and creator terms before applying.
          </p>
          <a
            href="https://bongacash.com/model-ref?c=777510"
            className="inline-block rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
            rel="sponsored nofollow"
          >
            Register with BongaCams
          </a>
          <p className="mt-3 text-xs text-muted">
            Referral link. We may earn a commission if you complete registration. The platform decides all outcomes.
          </p>
        </div>

        <div className="rounded-2xl border border-card-border bg-card p-6">
          <h2 className="mb-2 text-xl font-bold">LiveJasmin</h2>
          <p className="mb-4 text-sm text-muted">
            Apply through LiveJasmin’s creator sign-up page. The platform will guide you through its eligibility and verification steps. Country restrictions may apply.
          </p>
          <a
            href="https://ctwmsg.com/?siteId=npc&pageName=signup&prm[refererid]=affil28"
            className="inline-block rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
            rel="sponsored nofollow"
          >
            Apply to LiveJasmin
          </a>
          <p className="mt-3 text-xs text-muted">
            Referral link. Any commission does not influence the platform’s decision or your terms.
          </p>
        </div>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-xl font-bold text-foreground">Before you apply</h2>
        <p>
          These services are for adults only. You must meet the legal age requirement where you live and complete the platform’s own identity and age checks. Never submit identity documents through an unofficial intermediary; use only the platform’s secure registration process.
        </p>
        <p>
          WebcamSexSites.com may receive a referral commission when you use these links. This does not change the platform’s eligibility rules, registration decisions, payment terms or creator support. Read the platform agreement carefully and contact its support team for questions about creator accounts.
        </p>
        <p>
          We do not promise approval, specific earnings or any outcome. Platforms control all applications and decisions.
        </p>
        <p>
          Browse current live channels on the{" "}
          <Link href="/" className="text-accent">homepage directory</Link> or see our{" "}
          <Link href="/affiliate-disclosure" className="text-accent">affiliate disclosure</Link>.
        </p>
      </section>
    </article>
  );
}
