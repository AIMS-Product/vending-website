import { describe, expect, it } from "vitest";
import {
  ATTRIBUTION_KEYS,
  shortOccupation,
  stickyEventLine,
  MASTERCLASS_ICS_PATH,
  calendarIcs,
  calendarLinks,
  confirmedPlaybookParams,
  masterclassCalendarEvent,
  liveDayWord,
  masterclassLiveEnd,
  masterclassPhase,
  isSafeFirstName,
  parseWebinarStart,
  safeFirstName,
  stripPiiFromUrl,
  showUpLiveCopy,
  withLiveDay,
} from "./masterclass";
import { playbookHref } from "./playbook";

describe("parseWebinarStart", () => {
  it("reads the GHL date value as Central time", () => {
    expect(
      parseWebinarStart("October 6, 2026 at 7:30 PM CDT")?.toISOString(),
    ).toBe("2026-10-07T00:30:00.000Z");
    expect(
      parseWebinarStart(
        "October 6, 2026 Tuesday at 7:30 PM CDT",
      )?.toISOString(),
    ).toBe("2026-10-07T00:30:00.000Z");
  });

  it("uses the real Chicago offset, not the written zone: 'CST' in September is still CDT", () => {
    expect(
      parseWebinarStart("September 1, 2026 at 12 PM CST")?.toISOString(),
    ).toBe("2026-09-01T17:00:00.000Z");
  });

  it("switches to CST after daylight saving ends", () => {
    expect(
      parseWebinarStart("November 10, 2026 at 12 PM CST")?.toISOString(),
    ).toBe("2026-11-10T18:00:00.000Z");
  });

  it("takes the Central time when the value leads with Eastern (Dec 1 read as 7 PM CT)", () => {
    expect(
      parseWebinarStart(
        "December 1, 2026 at 7:00 PM EST / 6:00 PM CST",
      )?.toISOString(),
    ).toBe("2026-12-02T00:00:00.000Z");
    expect(
      parseWebinarStart("December 1, 2026 at 7:00 PM ET")?.toISOString(),
    ).toBe("2026-12-02T00:00:00.000Z");
  });

  it("returns null rather than guessing on text it cannot read", () => {
    expect(parseWebinarStart("next Tuesday")).toBeNull();
    expect(parseWebinarStart("Octember 6, 2026 at 7 PM")).toBeNull();
  });
});

describe("calendarLinks", () => {
  it("builds a 75-minute event in UTC for Google and a downloadable ics", () => {
    const links = calendarLinks({
      title: "Masterclass",
      details: "Zoom link in your email",
      start: new Date("2026-10-07T00:30:00.000Z"),
      minutes: 75,
    });
    expect(new URL(links.google).searchParams.get("dates")).toBe(
      "20261007T003000Z/20261007T014500Z",
    );
    expect(links.ics).toBe(MASTERCLASS_ICS_PATH);
  });
});

describe("calendarIcs", () => {
  const event = {
    title: "Masterclass",
    details: "Zoom link in your email, from Anthony; see you there",
    start: new Date("2026-10-07T00:30:00.000Z"),
    minutes: 75,
  };

  it("stamps the file with the time it was made, not the start", () => {
    const ics = calendarIcs(event, new Date("2026-09-30T15:04:05.678Z"));
    expect(ics).toContain("DTSTAMP:20260930T150405Z\r\n");
    expect(ics).toContain("DTSTART:20261007T003000Z\r\n");
    expect(ics).toContain("DTEND:20261007T014500Z\r\n");
  });

  it("escapes commas and semicolons in text fields", () => {
    expect(calendarIcs(event)).toContain(
      "DESCRIPTION:Zoom link in your email\\, from Anthony\\; see you there",
    );
  });
});

describe("personal calendar event", () => {
  const JOIN =
    "https://us06web.zoom.us/w/82284428904?tk=abcdefghijklmnopqrstuvwxyz0123456789";
  const start = new Date("2026-10-21T00:30:00.000Z");
  const personal = masterclassCalendarEvent(start, {
    joinUrl: JOIN,
    uidKey: "c1-1761093000000",
  });

  it("puts the join link in LOCATION and URL with a per-registrant UID", () => {
    const unfolded = calendarIcs(personal).replace(/\r\n /g, "");
    expect(unfolded).toContain(`LOCATION:${JOIN}\r\n`);
    expect(unfolded).toContain(`URL:${JOIN}\r\n`);
    expect(unfolded).toContain(
      "UID:masterclass-c1-1761093000000@vendingpreneurs.com\r\n",
    );
    expect(unfolded).toContain(`DESCRIPTION:Join here: ${JOIN}\\n`);
  });

  it("keeps every line within 75 octets (RFC 5545 folding)", () => {
    for (const line of calendarIcs(personal).split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });

  it("gives Google and Outlook the link as the location", () => {
    const links = calendarLinks(personal);
    expect(new URL(links.google).searchParams.get("location")).toBe(JOIN);
    expect(new URL(links.outlook).searchParams.get("location")).toBe(JOIN);
  });

  it("falls back to today's generic event when the link is not known yet", () => {
    const generic = masterclassCalendarEvent(start, {
      joinUrl: null,
      uidKey: "c1-1",
    });
    const ics = calendarIcs(generic);
    expect(ics).toContain("LOCATION:Zoom (link in your confirmation email)");
    expect(ics).not.toContain("URL:");
    expect(
      new URL(calendarLinks(generic).google).searchParams.has("location"),
    ).toBe(false);
  });
});

describe("ATTRIBUTION_KEYS", () => {
  it("carries Google click ids as well as UTMs and fbclid", () => {
    expect(ATTRIBUTION_KEYS).toEqual(
      expect.arrayContaining([
        "utm_source",
        "fbclid",
        "gclid",
        "gbraid",
        "wbraid",
      ]),
    );
  });
});

describe("safeFirstName", () => {
  it("accepts a plain name and rejects anything else", () => {
    expect(safeFirstName({ first: " Mary " })).toBe("Mary");
    expect(safeFirstName({ first: "Anne-Marie" })).toBe("Anne-Marie");
    expect(safeFirstName({ first: "O'Neil" })).toBe("O'Neil");
    expect(safeFirstName({ first: "<script>" })).toBeUndefined();
    expect(safeFirstName({ first: "evil.com" })).toBeUndefined();
    expect(safeFirstName({ first: "a".repeat(41) })).toBeUndefined();
    expect(safeFirstName({})).toBeUndefined();
  });

  it("keeps a whole first name, as the form accepts it", () => {
    expect(safeFirstName({ first: "Mary Jo" })).toBe("Mary Jo");
    expect(safeFirstName({ first: "  mary   jo " })).toBe("Mary jo");
    const hyphenated = "Bartholomew-Christopherson";
    expect(hyphenated).toHaveLength(26);
    expect(safeFirstName({ first: hyphenated })).toBe(hyphenated);
    expect(safeFirstName({ first: "a".repeat(40) })).toBe(`A${"a".repeat(39)}`);
    expect(safeFirstName({ first: "a".repeat(41) })).toBeUndefined();
  });

  it("refuses a sentence, so a link cannot print one in the H1", () => {
    expect(
      safeFirstName({ first: "Your account is suspended call now" }),
    ).toBeUndefined();
    expect(safeFirstName({ first: "visit evil.com" })).toBeUndefined();
  });

  it("capitalises the first letter", () => {
    expect(safeFirstName({ first: "adam" })).toBe("Adam");
    expect(safeFirstName({ first: "élodie" })).toBe("Élodie");
  });
});

describe("stripPiiFromUrl", () => {
  const base = "https://www.vendingpreneurs.com/masterclass-confirmed";

  it("removes a first value that is an email or a phone number", () => {
    expect(isSafeFirstName("a@b.com")).toBe(false);
    expect(isSafeFirstName("4155551234")).toBe(false);
    expect(stripPiiFromUrl(`${base}?first=a@b.com&utm_source=fb`)).toBe(
      `${base}?utm_source=fb`,
    );
    expect(stripPiiFromUrl(`${base}?first=4155551234`)).toBe(base);
  });

  it("removes the GHL contact_id and keeps attribution", () => {
    expect(
      stripPiiFromUrl(`${base}?contact_id=abc123XYZ&utm_source=fb&first=Jane`),
    ).toBe(`${base}?utm_source=fb&first=Jane`);
  });

  it("keeps a plain first name", () => {
    expect(isSafeFirstName("Jane")).toBe(true);
    expect(stripPiiFromUrl(`${base}?first=Jane`)).toBeNull();
    expect(stripPiiFromUrl(`${base}?first=Jane&email=j@x.com`)).toBe(
      `${base}?first=Jane`,
    );
  });
});

describe("confirmed page Playbook link", () => {
  it("keeps the ad attribution and the validated first name", () => {
    const href = playbookHref(
      confirmedPlaybookParams({
        first: "Mary",
        utm_source: "meta",
        utm_campaign: "sep-22",
        fbclid: "abc",
      }),
    );
    const query = new URL(href, "https://x.test").searchParams;
    expect(query.get("utm_source")).toBe("meta");
    expect(query.get("utm_campaign")).toBe("sep-22");
    expect(query.get("fbclid")).toBe("abc");
    expect(query.get("full_name")).toBe("Mary");
  });

  it("never forwards contact details or an invalid name", () => {
    const params = confirmedPlaybookParams({
      first: "http://x",
      email: "a@b.co",
      phone: "5415550123",
      full_name: "Someone Else",
      utm_source: "meta",
    });
    const query = new URL(playbookHref(params), "https://x.test").searchParams;
    expect(query.get("utm_source")).toBe("meta");
    expect(query.has("full_name")).toBe(false);
    expect(query.has("email")).toBe(false);
    expect(query.has("phone")).toBe(false);
  });
});

describe("masterclassPhase", () => {
  const startsAt = "2026-10-07T00:30:00.000Z";
  const at = (iso: string) => Date.parse(iso);

  it("is upcoming before the start, or with no readable start", () => {
    expect(masterclassPhase(at("2026-10-06T12:00:00Z"), startsAt)).toBe(
      "upcoming",
    );
    expect(masterclassPhase(at("2026-10-08T12:00:00Z"), null)).toBe("upcoming");
  });

  it("is live for 90 minutes from the start", () => {
    expect(masterclassPhase(at(startsAt), startsAt)).toBe("live");
    expect(masterclassPhase(at("2026-10-07T00:45:00Z"), startsAt)).toBe("live");
    expect(masterclassPhase(at("2026-10-07T01:59:59Z"), startsAt)).toBe("live");
  });

  it("is ended from 90 minutes after the start", () => {
    expect(masterclassPhase(at("2026-10-07T02:00:00Z"), startsAt)).toBe(
      "ended",
    );
    expect(masterclassPhase(at("2026-10-08T12:00:00Z"), startsAt)).toBe(
      "ended",
    );
  });

  it("ends the countdown's live window at the same instant", () => {
    expect(masterclassLiveEnd(startsAt)).toBe("2026-10-07T02:00:00.000Z");
    expect(masterclassLiveEnd(null)).toBeNull();
  });
});

describe("Show up live day wording", () => {
  // Tuesday, October 6, 2026 at 7:30 PM Central.
  const startsAt = "2026-10-07T00:30:00.000Z";

  it("says tonight on the event's own day in Central time", () => {
    // 8:00 AM Central on the 6th (13:00 UTC).
    const day = liveDayWord(Date.parse("2026-10-06T13:00:00Z"), startsAt);
    expect(day).toBe("tonight");
    expect(withLiveDay(showUpLiveCopy.bodyLead, day)).toBe(
      showUpLiveCopy.bodyLead,
    );
  });

  it("names the weekday on any earlier day, changing only that word", () => {
    // Thursday, October 1. Late on the 5th in Central is already the 6th in UTC.
    for (const now of ["2026-10-01T15:00:00Z", "2026-10-06T03:00:00Z"]) {
      const day = liveDayWord(Date.parse(now), startsAt);
      expect(day).toBe("on Tuesday");
      expect(withLiveDay(showUpLiveCopy.bodyLead, day)).toBe(
        "Show up live on Tuesday and you'll walk away with ",
      );
      expect(withLiveDay(showUpLiveCopy.bonuses[0].body, day)).toBe(
        "Exclusive discount — for live attendees who act on Tuesday only",
      );
    }
  });

  it("keeps the GHL word when the start is unknown", () => {
    expect(liveDayWord(Date.now(), null)).toBe("tonight");
    expect(liveDayWord(Date.now(), "not a date")).toBe("tonight");
  });
});

describe("stickyEventLine", () => {
  const start = "2026-10-07T00:30:00.000Z"; // Tue Oct 6, 7:30 PM CDT
  it("names the Central-time day and time before the start", () => {
    expect(stickyEventLine(start, Date.parse(start) - 1)).toBe(
      "Tue Oct 6 · 7:30 PM CT · Free",
    );
    expect(stickyEventLine(start, Date.parse(start) - 1, true)).toBe(
      "Tue Oct 6\n7:30 PM CT",
    );
  });
  it("drops the date once it has passed or is missing", () => {
    expect(stickyEventLine(start, Date.parse(start))).toBe(
      "Free live masterclass",
    );
    expect(stickyEventLine(null, 0)).toBe("Free live masterclass");
  });
});

describe("shortOccupation", () => {
  it("keeps the role before any detail", () => {
    expect(
      shortOccupation(
        "Blue-collar worker (Air Force, construction, mail carrier); ran a crypto-mining farm",
      ),
    ).toBe("Blue-collar worker");
    expect(shortOccupation("Corporate sales (startups, life insurance)")).toBe(
      "Corporate sales",
    );
    expect(shortOccupation("Sales team manager, software company")).toBe(
      "Sales team manager, software company",
    );
    expect(shortOccupation("(odd) text")).toBe("(odd) text");
  });
});
