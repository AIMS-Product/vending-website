import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourcePageRenderer } from "@/components/sections/ResourcePageRenderer";
import { resolvePhoneRequiredByFormId } from "@/lib/page-builder/resource-qualification-policy";
import {
  buildLeadAttribution,
  type LeadSearchParams,
} from "@/lib/lead-attribution";
import { normalizeBrandedPageTitle, pageTitle } from "@/lib/metadata-titles";
import { resolveDefaultQualificationFormVersion } from "@/lib/services/qualification-forms";
import { getPublishedSeoPageByPathOnce } from "@/lib/page-builder/request-cache";
import { defaultOgImage } from "@/lib/site";

export async function generateBuilderPageMetadata(
  routePrefix: string,
  slug: string,
): Promise<Metadata> {
  const page = await getPublishedSeoPageByPathOnce(`${routePrefix}/${slug}`);
  if (!page) notFound();
  const title = normalizeBrandedPageTitle(page.seo_title ?? page.title);

  return {
    title: pageTitle(title),
    description: page.meta_description ?? undefined,
    robots: page.noindex ? { index: false, follow: false } : undefined,
    alternates: {
      canonical: page.canonical_url ?? page.route_path,
    },
    openGraph: {
      title,
      description: page.meta_description ?? undefined,
      type: "article",
      images: [defaultOgImage],
    },
  };
}

export async function renderBuilderPage({
  routePrefix,
  slug,
  searchParams,
}: {
  routePrefix: string;
  slug: string;
  searchParams: Promise<LeadSearchParams>;
}) {
  const [page, query] = await Promise.all([
    getPublishedSeoPageByPathOnce(`${routePrefix}/${slug}`),
    searchParams,
  ]);
  if (!page) notFound();
  const defaultQualificationFormVersion =
    await resolveDefaultQualificationFormVersion();
  const phoneRequiredByFormId = await resolvePhoneRequiredByFormId(
    page.published_content,
    defaultQualificationFormVersion?.formId,
  );
  const attribution = buildLeadAttribution(query, page.route_path);

  return (
    <ResourcePageRenderer
      page={page}
      defaultQualificationFormId={defaultQualificationFormVersion?.formId}
      phoneRequiredByFormId={phoneRequiredByFormId}
      leadAttribution={attribution}
      idempotencyKeyPrefix={randomUUID()}
    />
  );
}
