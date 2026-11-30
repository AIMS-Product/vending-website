import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PublicLeadForm } from "@/components/forms/PublicLeadForm";
import { buildLeadAttribution } from "@/lib/lead-attribution";
import { initialLeadActionState } from "@/app/lead-action-state";
import {
  LEAD_MAGNET_LANDING_PATHS,
  isLeadMagnetLandingPath,
} from "@/lib/content/lead-magnet-landing-routes";
import { hidesChatWidget } from "@/lib/content/booking-funnel-routes";
import {
  roadmapLandingPage,
  financeTemplatesLandingPage,
  financeTemplatesThankYouPage,
} from "@/lib/content/lead-magnets";
import { pickPopup, type Popup } from "@/lib/content/popups";

const route = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({
  usePathname: () => route.path,
  useRouter: () => ({ push: vi.fn() }),
}));

const campaign = { active: true, targetUrlPatterns: ["/resources/*"] } as Popup;

describe("focused lead magnet landing pages", () => {
  it.each(LEAD_MAGNET_LANDING_PATHS)(
    "leaves only case studies navigation on %s",
    (path) => {
      route.path = path;
      const header = renderToStaticMarkup(<Header />);
      expect(
        [...header.matchAll(/<a[^>]+href="([^"]+)"/g)].map((match) => match[1]),
      ).toEqual(["/case-studies"]);
      expect(header).toContain('target="_blank"');
      expect(header).toContain("opens in a new tab");
      expect(header).not.toContain("Vendingpreneurs home");
      expect(renderToStaticMarkup(<Footer />)).toBe("");
      expect(hidesChatWidget(path)).toBe(true);
      expect(pickPopup(path, [campaign])).toBeNull();
      expect(pickPopup(path, [campaign], { preview: true })).toBeNull();
      expect(isLeadMagnetLandingPath(path + "/")).toBe(true);
    },
  );

  it.each([
    "/about",
    "/newsletter",
    "/resources",
    "/resources/apartment-pop-in-script-thank-you",
    "/resources/roadmap-thank-you",
    "/resources/finance-templates-thank-you",
    "/resources/other",
    "/resources/roadmap/extra",
  ])("keeps other routes outside the policy: %s", (path) => {
    expect(isLeadMagnetLandingPath(path)).toBe(false);
  });

  it("keeps normal site navigation on other pages", () => {
    route.path = "/about";
    expect(renderToStaticMarkup(<Header />)).toContain('href="/contact"');
    expect(renderToStaticMarkup(<Footer />)).toContain('aria-label="Footer"');
  });

  it.each(LEAD_MAGNET_LANDING_PATHS)(
    "keeps privacy in place with one form submission on %s",
    (path) => {
      route.path = path;
      const html = renderToStaticMarkup(
        <PublicLeadForm
          action={async () => initialLeadActionState}
          attribution={buildLeadAttribution({}, path)}
          idempotencyKey="privacy-test"
          submitLabel="Get the PDF"
          intent="qualification"
          nameEmailOnly
          phoneRequired={false}
        />,
      );
      expect(html).toContain('aria-haspopup="dialog"');
      expect(html).toContain("<dialog");
      expect(html).toContain('aria-label="Privacy Policy"');
      expect(html).toContain("Close privacy policy");
      expect(html).not.toContain('href="/privacy"');
      expect((html.match(/type="submit"/g) ?? []).length).toBe(1);
    },
  );

  it("retains the normal privacy link on other forms", () => {
    route.path = "/contact";
    const html = renderToStaticMarkup(
      <PublicLeadForm
        action={async () => initialLeadActionState}
        attribution={buildLeadAttribution({}, "/contact")}
        idempotencyKey="privacy-test"
        submitLabel="Send"
        intent="contact"
      />,
    );
    expect(html).toContain('href="/privacy"');
    expect(html).not.toContain("<dialog");
  });
});

// Acquisition attribution may differ from the page currently rendering.
describe("privacy policy route source", () => {
  it("uses the current landing page rather than original acquisition attribution", () => {
    route.path = "/resources/apartment-pop-in-script";
    const html = renderToStaticMarkup(
      <PublicLeadForm
        action={async () => initialLeadActionState}
        attribution={buildLeadAttribution({}, "/about")}
        idempotencyKey="attribution-test"
        submitLabel="Get the PDF"
        intent="qualification"
        nameEmailOnly
        phoneRequired={false}
      />,
    );
    expect(html).toContain("<dialog");
    expect(html).not.toContain('href="/privacy"');
  });
  it("does not keep the dialog policy after navigating to another page", () => {
    route.path = "/contact";
    const html = renderToStaticMarkup(
      <PublicLeadForm
        action={async () => initialLeadActionState}
        attribution={buildLeadAttribution(
          {},
          "/resources/apartment-pop-in-script",
        )}
        idempotencyKey="attribution-test"
        submitLabel="Send"
        intent="contact"
      />,
    );
    expect(html).toContain('href="/privacy"');
    expect(html).not.toContain("<dialog");
  });
});

function navigableContentHrefs(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(navigableContentHrefs);
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, nested]) =>
    ["href", "ctaHref"].includes(key) && typeof nested === "string" && nested
      ? [nested]
      : navigableContentHrefs(nested),
  );
}

describe("lead magnet body navigation", () => {
  it.each([roadmapLandingPage, financeTemplatesLandingPage])(
    "has no embedded booking/navigation CTA on $route_path",
    (page) => {
      expect(navigableContentHrefs(page.published_content)).toEqual([]);
    },
  );
  it("preserves finance thank-you downloads and its existing next steps", () => {
    expect(
      navigableContentHrefs(financeTemplatesThankYouPage.published_content),
    ).toContain("/contact");
  });
});
