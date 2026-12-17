"use server";

import { submitPublicLeadAction } from "@/app/lead-action-handler";
import type { PublicLeadActionState } from "@/app/lead-action-state";

// Keep booking validation separate from downloads and page-builder applications.
// oxlint-disable-next-line react-doctor/server-auth-actions -- Public booking intake must accept unauthenticated prospects.
export async function submitBookingLead(
  _prev: PublicLeadActionState,
  formData: FormData,
): Promise<PublicLeadActionState> {
  return submitPublicLeadAction("contact", formData, true);
}

export async function submitBookingApplication(
  _prev: PublicLeadActionState,
  formData: FormData,
): Promise<PublicLeadActionState> {
  return submitPublicLeadAction("apply", formData, true);
}
