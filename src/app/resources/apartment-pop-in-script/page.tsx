import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { antonFont } from "@/app/fonts";
import { submitApartmentPopInDownload } from "@/app/qualification-intake/actions";
import { PublicLeadForm } from "@/components/forms/PublicLeadForm";
import { Container } from "@/components/ui/Container";
import { newsletterNoticeForPath } from "@/lib/content/lead-magnets";
import {
  buildLeadAttribution,
  type LeadSearchParams,
} from "@/lib/lead-attribution";

const path = "/resources/apartment-pop-in-script";
export const metadata: Metadata = {
  title: "Apartment Pop-In Script",
  description:
    "Start a useful conversation with an apartment property manager. Get the free pop-in script, discovery questions and follow-up wording.",
  alternates: { canonical: path },
};

export default async function ApartmentPopInScriptPage({
  searchParams,
}: {
  searchParams: Promise<LeadSearchParams>;
}) {
  const attribution = {
    ...buildLeadAttribution(await searchParams, path),
    source_page_slug: "apartment-pop-in-script",
    source_block_id: "apartment-pop-in-script-download",
    source_cta_tracking_name: "apartment-pop-in-script-download",
  };
  return (
    <main
      className={`${antonFont()} text-ink overflow-x-hidden bg-[#f5fbff] py-16 lg:py-24`}
    >
      <Container className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-bold text-[#237cb1]">
            Free apartment location resource
          </p>
          <h1
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.05] font-black uppercase"
          >
            Apartment pop-in script
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">
            A practical pop-in script for approaching apartment communities with
            a resident-focused micro-market offer.
          </p>
          <ul className="mt-8 grid gap-4 text-base leading-relaxed text-slate-700">
            <li>A clear opening you can make your own.</li>
            <li>
              What to say if they already have vending, or have nothing in
              place.
            </li>
            <li>
              Questions for finding the decision-maker and agreeing on the next
              step.
            </li>
          </ul>
        </div>
        <section aria-labelledby="download-heading">
          <h2 id="download-heading" className="mb-5 text-2xl font-black">
            Get the apartment pop-in script
          </h2>
          <PublicLeadForm
            action={submitApartmentPopInDownload}
            attribution={attribution}
            idempotencyKey={`apartment-pop-in-script:${randomUUID()}`}
            submitLabel="Get the free PDF"
            intent="qualification"
            nameEmailOnly
            phoneRequired={false}
            notice={newsletterNoticeForPath(path)}
          />
        </section>
      </Container>
    </main>
  );
}
