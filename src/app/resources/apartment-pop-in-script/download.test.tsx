import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PublicLeadForm } from "@/components/forms/PublicLeadForm";
import { buildLeadAttribution } from "@/lib/lead-attribution";
import { CODED_ROUTE_PATHS } from "@/lib/page-builder/coded-route-paths";
import { newsletterNoticeForPath } from "@/lib/content/lead-magnets";
import { submitApartmentPopInDownload } from "@/app/qualification-intake/actions";

const mocks = vi.hoisted(() => ({
  intake: vi.fn(),
  limit: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/resources/apartment-pop-in-script",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("next/server", () => ({ after: vi.fn() }));
vi.mock("@/lib/services/qualification-intake", async () => {
  const actual = await vi.importActual<
    typeof import("@/lib/services/qualification-intake")
  >("@/lib/services/qualification-intake");
  return { ...actual, createQualificationIntakeSession: mocks.intake };
});
vi.mock("@/lib/public-rate-limit", async () => {
  const actual = await vi.importActual<
    typeof import("@/lib/public-rate-limit")
  >("@/lib/public-rate-limit");
  return { ...actual, checkPublicRateLimit: mocks.limit };
});

const path = "/resources/apartment-pop-in-script";
beforeEach(() => {
  mocks.intake.mockReset().mockResolvedValue({
    leadId: "download-lead",
    qualificationUrl: "/qualify/never-show",
  });
  mocks.limit.mockReset().mockResolvedValue(true);
});

describe("apartment script email gate", () => {
  it("lets the PDF bypass the builder-page existence gate", () => {
    expect(CODED_ROUTE_PATHS.has(`${path}.pdf`)).toBe(true);
    expect(CODED_ROUTE_PATHS.has(`${path}-thank-you`)).toBe(true);
  });
  it("shows only name/email contact fields and the newsletter notice", () => {
    const html = renderToStaticMarkup(
      <PublicLeadForm
        action={submitApartmentPopInDownload}
        attribution={buildLeadAttribution({}, path)}
        idempotencyKey="test"
        submitLabel="Get the free PDF"
        intent="qualification"
        nameEmailOnly
        phoneRequired={false}
        notice={newsletterNoticeForPath(path)}
      />,
    );
    expect(html).toContain('name="full_name"');
    expect(html).toContain('name="email"');
    expect(html).not.toContain('name="phone"');
    expect(html).not.toContain('name="first_name"');
    expect(html).not.toContain('name="last_name"');
    expect(html).not.toContain('name="consent_contact"');
    expect(html).toContain("our weekly newsletter");
  });
  it("owns the resource attribution and skips the qualification destination", async () => {
    const form = new FormData();
    form.set("full_name", "Test Person");
    form.set("email", "test@example.com");
    form.set("landing_path", "/resources/finance-templates");
    form.set("phone", "forged");
    const result = await submitApartmentPopInDownload({ status: "idle" }, form);
    expect(mocks.intake).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: "Test Person",
        email: "test@example.com",
        phone: "",
        landingPath: path,
        sourcePath: path,
        sourcePageSlug: "apartment-pop-in-script",
      }),
    );
    expect(result).toEqual(
      expect.objectContaining({
        status: "success",
        redirectHref: `${path}-thank-you`,
      }),
    );
    expect(JSON.stringify(result)).not.toContain("/qualify/");
  });
  it("does not capture a request rejected by the shared rate limiter", async () => {
    mocks.limit.mockResolvedValue(false);
    const result = await submitApartmentPopInDownload(
      { status: "idle" },
      new FormData(),
    );
    expect(result.status).toBe("error");
    expect(mocks.intake).not.toHaveBeenCalled();
  });
  it("does not silently subscribe finance-template downloads", () => {
    expect(
      newsletterNoticeForPath("/resources/finance-templates"),
    ).toBeUndefined();
    expect(newsletterNoticeForPath("/resources/roadmap")).toContain(
      "weekly newsletter",
    );
    expect(newsletterNoticeForPath(path)).toContain("weekly newsletter");
  });
});
