import { randomUUID } from "node:crypto";
import Image from "next/image";
import type { Metadata } from "next";
import { antonFont } from "@/app/fonts";
import { submitLocationChecklistDownload } from "@/app/qualification-intake/actions";
import { PublicLeadForm } from "@/components/forms/PublicLeadForm";
import { Container } from "@/components/ui/Container";
import { newsletterNoticeForPath } from "@/lib/content/lead-magnets";
import {
  buildLeadAttribution,
  type LeadSearchParams,
} from "@/lib/lead-attribution";

const path = "/resources/before-you-say-yes-to-a-location";
export const metadata: Metadata = {
  title: "Before You Say Yes to a Location",
  description:
    "A free vending location checklist for checking buyers, placement, service access and costs before you commit.",
  alternates: { canonical: path },
};
export default async function LocationChecklistPage({
  searchParams,
}: {
  searchParams: Promise<LeadSearchParams>;
}) {
  const attribution = {
    ...buildLeadAttribution(await searchParams, path),
    source_page_slug: "before-you-say-yes-to-a-location",
    source_block_id: "location-checklist-download",
    source_cta_tracking_name: "location-checklist-download",
  };
  return (
    <main
      className={`${antonFont()} text-ink overflow-x-hidden bg-[#f5fbff] py-12 lg:py-20`}
    >
      <Container className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="text-sm font-bold text-[#237cb1]">
            Free vending location checklist
          </p>
          <h1
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="mt-4 max-w-3xl text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.08] uppercase"
          >
            Before you say yes
            <br />
            to a location
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">
            A yes from the property is the start. Check who will buy, how you
            will serve them and what the location will cost.
          </p>
        </div>
        <section
          aria-labelledby="download-heading"
          className="rounded-xl border border-[#c7def0] bg-white p-6 lg:row-span-2 lg:p-8"
        >
          <h2 id="download-heading" className="mb-3 text-2xl font-bold">
            Take it on your next site visit
          </h2>
          <p className="mb-6 leading-relaxed text-slate-700">
            Get the three-page checklist and printable notes worksheet.
          </p>
          <PublicLeadForm
            action={submitLocationChecklistDownload}
            attribution={attribution}
            idempotencyKey={`location-checklist:${randomUUID()}`}
            submitLabel="Get the free checklist"
            intent="qualification"
            nameEmailOnly
            phoneRequired={false}
            notice={newsletterNoticeForPath(path)}
          />
        </section>
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold">Know what to check</h2>
          <ul className="mt-5 grid gap-4 leading-relaxed text-slate-700">
            <li>
              <strong>Buyers and demand:</strong> daily presence, budgets,
              product fit and seasonal events.
            </li>
            <li>
              <strong>Placement and service:</strong> real customer paths,
              access, stocking and approvals.
            </li>
            <li>
              <strong>Costs and a decision:</strong> setup costs, ongoing
              expenses and the answers to verify before spending.
            </li>
          </ul>
          <Image
            className="mt-8 h-auto w-full max-w-sm rounded-lg border border-[#c7def0]"
            src="/resources/before-you-say-yes-to-a-location-cover.png"
            width={612}
            height={792}
            alt="First page of the Before You Say Yes to a Location checklist"
          />
        </div>
      </Container>
    </main>
  );
}
