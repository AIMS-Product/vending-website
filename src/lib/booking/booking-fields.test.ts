import { expect, it } from "vitest";
import {
  bookingMetadata,
  readBookingZip,
  targetZipFields,
} from "./booking-fields";
import { VP_CONSENT_CONTACT_LABEL } from "@/lib/qualification/vp-fields";

it.each(["", "1234", "123456", "12a45", "12 34"])(
  "rejects invalid ZIP %s",
  (zip) => {
    const data = new FormData();
    data.set("target_zip", zip);
    expect(readBookingZip(data)).toBeNull();
    expect(targetZipFields({ target_zip: zip })).toEqual({});
  },
);

it.each([false, true])(
  "records optional consent %s independently of target ZIP",
  (optedIn) => {
    const data = new FormData();
    expect(readBookingZip(data)).toBeNull();
    data.set("target_zip", "02108");
    if (optedIn) data.set("consent_contact", "true");
    expect(readBookingZip(data)).toBe("02108");
    const meta = bookingMetadata(data, "02108", "contact", new Headers(), null);
    expect(meta.consent_contact).toBe(optedIn);
    expect(meta.consent_contact_label).toBe(VP_CONSENT_CONTACT_LABEL);
    expect(Object.values(targetZipFields(meta))).toEqual(["02108"]);
    expect(targetZipFields({})).toEqual({});
  },
);
