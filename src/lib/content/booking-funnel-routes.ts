import { isLeadMagnetLandingPath } from "@/lib/content/lead-magnet-landing-routes";
import { isMikeBioPath } from "@/lib/routing/mike-bio";
import { bookingPages } from "./booking-pages";
import { CONTACT_CLONE_SLUGS } from "./contact-clone-pages";
import { isLegacyLeadPath } from "./legacy-routes";

/**
 * Every booking funnel: /contact, /book-now, the contact clones and the
 * social-ad landers. One list, because two separate rules key off it.
 *
 * 1. No chrome (Adam, 2026-09-17). Every nav link, footer link and "Get in
 *    touch" button on these pages is a way out, and their only job is the form.
 *    Dropping the footer does not strand the Privacy Policy — PublicLeadForm
 *    and ApplyDisclaimer both link it on all of them.
 * 2. Links pointing at them keep their UTM attribution. This used to ride on
 *    `legacyLeadRoutes`, so it silently covered only the pages that had not
 *    been rebuilt yet: the four social-ad landers never qualified, and the
 *    contact clones stopped qualifying the moment they became real routes.
 *    Keying both rules off one list is what stops that drifting again.
 *
 * The clone and social-ad routes are read off their own registries so a new
 * booking page is covered the day it is added.
 */
const HAND_WRITTEN_BOOKING_ROUTES = [
  "/contact",
  "/book-now",
  "/masterclass",
  // The rest of the webinar funnel: entry points from GHL emails, SMS and ads.
  "/playbook",
  "/playbook/checkout",
  // The $5 First Location Playbook (plans/ltf-v2-pdf-ab).
  "/playbook/guide",
  "/masterclass-replay-dna",
  "/masterclass-replay-adnb",
  "/masterclass-replay-meta",
  "/masterclass-replay-advisory",
  "/qa",
] as const;

export const BOOKING_FUNNEL_PATHS: readonly string[] = [
  ...HAND_WRITTEN_BOOKING_ROUTES,
  ...CONTACT_CLONE_SLUGS.map((slug) => `/${slug}`),
  ...Object.values(bookingPages).map((page) => page.path),
];

const BOOKING_FUNNEL_PATH_SET: ReadonlySet<string> = new Set(
  BOOKING_FUNNEL_PATHS,
);

/** True on a booking funnel: no header, no footer, and links keep their UTMs. */
export function isBookingFunnelPath(pathname: string): boolean {
  return BOOKING_FUNNEL_PATH_SET.has(pathname);
}

/**
 * The surfaces a lead reaches *after* the form: the scored result page (its
 * four fit states are query params on one route), the apply thank-you, and the
 * qualification questionnaire between them.
 *
 * Deliberately NOT in BOOKING_FUNNEL_PATHS. That list also drives UTM
 * preservation on links pointing at a route, and these are redirect targets —
 * nothing links to them from an ad, so claiming them as attribution
 * destinations would be a lie. `/qualify` already earns its attribution
 * separately, as a LEAD_DESTINATION_PREFIX in lead-attribution-links.ts.
 *
 * Chrome comes off for the same reason it does on the funnels (Adam,
 * 2026-09-17): the lead's next step is the calendar embed or their inbox, and
 * a nav bar reopens the whole site the moment they convert.
 */
const POST_CONVERSION_PATHS = [
  "/thank-you",
  "/thank-you-for-applying",
  "/masterclass-confirmed",
  "/playbook/thank-you",
  "/playbook/guide-thanks",
  "/playbook/guide-access",
] as const;

const POST_CONVERSION_PATH_SET: ReadonlySet<string> = new Set(
  POST_CONVERSION_PATHS,
);

/**
 * The staff walkthrough of the webinar funnel. Not a lead surface, so it is in
 * neither list above, but it renders bare like the pages it reviews: the
 * header's cohort banner ("1 open seat left") read as a live offer on it.
 */
const MASTERCLASS_REVIEW_PATH = "/masterclass-review";

/**
 * True anywhere the site chrome stays off: the booking funnels and everything
 * after the form. Header, footer and the chatbot's unprompted teaser all key
 * off this. Attribution keys off `isBookingFunnelPath` instead — the two
 * questions have different answers and must not be collapsed.
 */
export function isFunnelChromePath(pathname: string): boolean {
  if (isBookingFunnelPath(pathname)) return true;
  if (POST_CONVERSION_PATH_SET.has(pathname)) return true;
  if (pathname === MASTERCLASS_REVIEW_PATH) return true;
  // The questionnaire is one dynamic route per session token.
  return pathname.startsWith("/qualify/");
}

/**
 * True where the chatbot keeps its unprompted teaser to itself: everywhere the
 * chrome is off, plus /pre-call-resources. That page keeps its header and
 * footer, but everyone on it has already booked, and the teaser opens with
 * "Looking into starting a vending business?" over the middle of a phone
 * screen, on top of the videos they were sent there to watch. The launcher
 * still renders, so a question before the call is one tap away.
 *
 * The legacy lead pages (`[legacyLeadPath]`) are booking pages: the teaser
 * opened over their Calendly month grid (UI audit, 2026-09-22). Header and
 * Footer drop on them through their own isLegacyLeadPath gate, not through
 * isFunnelChromePath, which also sets the analytics page group.
 */
export function suppressesChatTeaser(pathname: string): boolean {
  return (
    isFunnelChromePath(pathname) ||
    isLegacyLeadPath(pathname) ||
    pathname === "/pre-call-resources"
  );
}

/**
 * True on the webinar funnel (/masterclass, its confirmation, the replays,
 * /playbook and the staff review page), where the chatbot does not mount at
 * all. The launcher covered CTAs, stats and checkout lines there, and the
 * auto-opening greeting covered the review page's footer links (round-1 QA).
 * The other booking funnels keep the launcher; only their teaser is off.
 */
export function hidesChatWidget(pathname: string): boolean {
  return (
    isLeadMagnetLandingPath(pathname) ||
    isMikeBioPath(pathname) ||
    pathname === "/masterclass" ||
    pathname === "/masterclass-confirmed" ||
    pathname === MASTERCLASS_REVIEW_PATH ||
    pathname === "/playbook" ||
    pathname === "/playbook/checkout" ||
    pathname === "/playbook/thank-you" ||
    pathname.startsWith("/playbook/guide") ||
    pathname.startsWith("/masterclass-replay-")
  );
}
