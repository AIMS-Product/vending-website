/** Exact coded resource landing pages with a single download goal. */
export const LEAD_MAGNET_LANDING_PATHS = [
  "/resources/roadmap",
  "/resources/finance-templates",
  "/resources/apartment-pop-in-script",
] as const;

export function isLeadMagnetLandingPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "");
  return LEAD_MAGNET_LANDING_PATHS.some((landing) => landing === path);
}
