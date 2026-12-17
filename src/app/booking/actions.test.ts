import { beforeEach, expect, it, vi } from "vitest";
import { submitBookingApplication, submitBookingLead } from "./actions";
import { submitApplicationLead } from "@/app/apply/actions";
import { initialLeadActionState } from "@/app/lead-action-state";
import { submitLead } from "@/lib/services/leads";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/public-rate-limit", () => ({
  requestIp: () => null,
  checkPublicRateLimit: async () => true,
}));
vi.mock("@/lib/services/leads", () => ({
  submitLead: vi.fn(async () => ({ leadId: "local-test" })),
}));
beforeEach(() => {
  vi.clearAllMocks();
});
for (const submit of [submitBookingApplication, submitBookingLead]) {
  it("rejects an omitted or malformed booking ZIP before storage", async () => {
    const data = new FormData();
    for (const zip of ["", "1234", "9999X"]) {
      if (zip) data.set("target_zip", zip);
      expect(await submit(initialLeadActionState, data)).toMatchObject({
        status: "error",
      });
    }
    expect(submitLead).not.toHaveBeenCalled();
  });
  it.each([true, false])(
    "stores ZIP with optional consent %s",
    async (optedIn) => {
      const data = new FormData();
      data.set("target_zip", "02108");
      if (optedIn) data.set("consent_contact", "true");
      expect(await submit(initialLeadActionState, data)).toMatchObject({
        status: "success",
      });
      expect(submitLead).toHaveBeenCalledWith(
        expect.objectContaining({
          metadata: expect.objectContaining({
            target_zip: "02108",
            consent_contact: optedIn,
          }),
        }),
      );
    },
  );
}
it("does not require ZIP on unrelated resource applications", async () => {
  expect(
    await submitApplicationLead(initialLeadActionState, new FormData()),
  ).toMatchObject({ status: "success" });
  expect(vi.mocked(submitLead).mock.calls[0][0].metadata).toBeUndefined();
});
