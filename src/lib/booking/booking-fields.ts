import { VP_CONSENT_CONTACT_LABEL } from "@/lib/qualification/vp-fields";
import type { Json } from "@/types/database";

const zipPattern = /^[0-9]{5}$/;
const closeTargetZip = "custom.cf_RHOu8pmE8dz4IfjsKo4uqeMjp1pxuOoKPWBZptEAE6H";

export function readBookingZip(data: FormData) {
  const value = data.get("target_zip");
  return typeof value === "string" && zipPattern.test(value.trim())
    ? value.trim()
    : null;
}

export const zipError = {
  status: "error" as const,
  message: "Check the highlighted fields and try again.",
  fieldErrors: { targetZip: ["Enter a five-digit target ZIP code."] },
};

export function bookingMetadata(
  data: FormData,
  targetZip: string,
  form: "apply" | "contact",
  headers: Pick<Headers, "get">,
  ip: string | null | undefined,
) {
  // The same submission row holds the phone, source, UTMs and user agent.
  return {
    target_zip: targetZip,
    booking_form: form === "contact" ? "social-v1" : "legacy-application-v1",
    consent_contact: data.get("consent_contact") === "true",
    consent_contact_label: VP_CONSENT_CONTACT_LABEL,
    consent_recorded_at: new Date().toISOString(),
    consent_page: headers.get("referer")?.split(/[?#]/)[0] ?? null,
    consent_ip: ip ?? null,
  };
}

// The Close lead field is text. Keep leading zeros and omit absent ZIPs.
export function targetZipFields(metadata: Json | undefined) {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata))
    return {};
  const zip = metadata.target_zip;
  return typeof zip === "string" && zipPattern.test(zip)
    ? { [closeTargetZip]: zip }
    : {};
}
