/** Local visual review can never bypass production capture. */
export function isLeadMagnetLocalPreview(
  environment: string | undefined,
  flag: string | undefined,
) {
  return environment === "development" && flag === "1";
}
