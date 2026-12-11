import "server-only";
import { z } from "zod";

const optionalEnv = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().optional(),
);

const optionalTrimmedOptionalEnv = z.preprocess((value) => {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}, z.string().optional());

const optionalTrimmedEnv = (fallback: string) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.string().trim().min(1).default(fallback),
  );

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_SITE_URL: z.string().trim().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
  RESEND_API_KEY: optionalEnv,
  LEAD_NOTIFICATION_TO: optionalEnv,
  LEAD_NOTIFICATION_FROM: optionalEnv,
  // Secondary from-address source: some Resend setups configure this name
  // instead of LEAD_NOTIFICATION_FROM. The chatbot email sender (see
  // src/lib/chatbot/emails.ts resolveFromAddress) tries LEAD_NOTIFICATION_FROM
  // first, then this, then a hardcoded default — so a send never fails purely
  // because one specific env var name wasn't the one that got set.
  RESEND_FROM_EMAIL: optionalEnv,
  LEAD_NOTIFICATION_SUBJECT_PREFIX: optionalEnv,
  SLACK_WEBHOOK_URL: optionalEnv,
  MONEY_PAGE_INGEST_URL: optionalTrimmedOptionalEnv,
  MONEY_PAGE_SECRET: optionalTrimmedOptionalEnv,
  /** PostHog project token (public by design). Unset = PostHog off. */
  NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN: optionalTrimmedOptionalEnv,
  CRON_SECRET: optionalTrimmedOptionalEnv,
  /** Bearer key for the read-only reporting API (/api/reporting/*). */
  REPORTING_API_KEY: optionalTrimmedOptionalEnv,
  CALENDLY_WEBHOOK_SIGNING_KEY: optionalTrimmedOptionalEnv,
  CALENDLY_API_TOKEN: optionalTrimmedOptionalEnv,
  /**
   * Bearer secret the vp-webinars GitHub Action presents when it POSTs its
   * snapshot to /api/admin/webinar-ingest. Same value lives in that repo's
   * Actions secrets. Absent means the receiver answers 503 and nothing lands.
   */
  WEBINAR_INGEST_SECRET: optionalTrimmedOptionalEnv,
  /**
   * Bearer secret ManyChat flows present when they POST a stage event to
   * /api/admin/manychat-ingest. Absent means the receiver answers 503.
   */
  MANYCHAT_INGEST_SECRET: optionalTrimmedOptionalEnv,
  GOOGLE_ADS_SYNC_SECRET: optionalTrimmedOptionalEnv,
  /**
   * Zapier catch hook that sends each booked call to Google Ads as a
   * "CRM - Booked Call" conversion. Absent means the daily run answers 503.
   */
  GOOGLE_ADS_BOOKED_CALL_WEBHOOK_URL: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() ? value.trim() : undefined,
    z.string().url().startsWith("https://").optional(),
  ),
  /**
   * ManyChat page API keys, one per Instagram account (Bearer = whole key).
   * Absent means that account's events land without enrichment.
   * `MANYCHAT_API_KEY` is the original single key (Mike's page); it is the
   * fallback for Mike when `MANYCHAT_API_KEY_MIKE` is unset.
   */
  MANYCHAT_API_KEY: optionalTrimmedOptionalEnv,
  MANYCHAT_API_KEY_MIKE: optionalTrimmedOptionalEnv,
  MANYCHAT_API_KEY_ANTHONY: optionalTrimmedOptionalEnv,
  // Bitly click sync for the YouTube attribution tab. Absent means the clicks
  // stage of the funnel reports "not connected" rather than zero.
  BITLY_ACCESS_TOKEN: optionalTrimmedOptionalEnv,
  BITLY_GROUP_GUID: optionalTrimmedOptionalEnv,
  /**
   * GA4 visits ingest. The whole service-account JSON key, as downloaded from
   * Google Cloud. Absent means the visits stage falls back to
   * `lead_page_views`, which has no history before 2026-09-10.
   */
  GA4_SERVICE_ACCOUNT_JSON: optionalTrimmedOptionalEnv,
  GA4_PROPERTY_ID: optionalTrimmedOptionalEnv,
  /**
   * The Search Console property to read with the GA4 service account, e.g.
   * `sc-domain:vendingpreneurs.com`. Absent (or no GA4 key) means the
   * search-console connector records "skipped".
   */
  GSC_SITE_URL: optionalTrimmedOptionalEnv,
  DATAFORSEO_LOGIN: optionalTrimmedOptionalEnv,
  DATAFORSEO_PASSWORD: optionalTrimmedOptionalEnv,
  DATAFORSEO_MONTHLY_BUDGET_USD: optionalTrimmedOptionalEnv,
  /**
   * GoHighLevel v2 private integration token (`pit-...`) and the sub-account
   * location id. Read-only use. Absent means the ghl-email / ghl-forms
   * connectors record "skipped" and the Channels tab shows Not connected.
   */
  GHL_API_KEY: optionalTrimmedOptionalEnv,
  GHL_LOCATION_ID: optionalTrimmedOptionalEnv,
  /**
   * Write-scoped GHL token for our own location, used ONLY by the masterclass
   * registration (`lib/ghl/webinar-registration.ts`). Absent means the form
   * refuses to register rather than pretending to.
   */
  GHL_WRITE_TOKEN: optionalTrimmedOptionalEnv,
  /**
   * HMAC key (>= 32 chars) for the `mc_session` cookie that lets the
   * /masterclass-confirmed intake form write to the contact that just
   * registered. Absent means no cookie and no intake form; registration is
   * unaffected.
   */
  MASTERCLASS_SESSION_SECRET: optionalTrimmedOptionalEnv,
  /**
   * Personal Zoom link at sign-up (.claude/specs/2026-10-13-personal-zoom-link.md).
   * Zoom Server-to-Server app on Anthony's account (same as vp-webinars),
   * scopes webinar:write:registrant:admin + webinar:read:list_webinars:admin.
   * Any one absent -> the site does not register in Zoom; the GHL > Zoom zap
   * fills `Zoom Url` as before.
   */
  ANTHONY_ZOOM_ACCOUNT_ID: optionalTrimmedOptionalEnv,
  ANTHONY_ZOOM_CLIENT_ID: optionalTrimmedOptionalEnv,
  ANTHONY_ZOOM_CLIENT_SECRET: optionalTrimmedOptionalEnv,
  /** HMAC key (>= 32 chars) for /masterclass/cal/<token>. Absent -> generic calendar buttons, no Calendar Link. */
  MASTERCLASS_CAL_SECRET: optionalTrimmedOptionalEnv,
  /** Id of the GHL contact field "Calendar Link" (created by hand once). Absent -> that field is not written. */
  GHL_CALENDAR_LINK_FIELD_ID: optionalTrimmedOptionalEnv,
  /**
   * Google Wallet event-ticket pass (.claude/specs/2026-10-23-google-wallet-pass.md).
   * Issuer id from the Pay & Wallet console; the service-account key JSON as one
   * string. Either absent -> no wallet button, the reminder cron does nothing.
   */
  GOOGLE_WALLET_ISSUER_ID: optionalTrimmedOptionalEnv,
  GOOGLE_WALLET_SA_KEY: optionalTrimmedOptionalEnv,
  /** 0-100 share of registrants shown the button (by contact id). Absent -> 0. */
  GOOGLE_WALLET_ROLLOUT_PERCENT: optionalTrimmedOptionalEnv,
  /**
   * Apple Wallet signing: pass type id, team id, and the pass certificate, its
   * key and Apple's WWDR intermediate as PEM (raw or base64). Any absent -> no
   * Apple button. Shares GOOGLE_WALLET_ROLLOUT_PERCENT / ?wallet=1.
   */
  APPLE_WALLET_PASS_TYPE_ID: optionalTrimmedOptionalEnv,
  APPLE_WALLET_TEAM_ID: optionalTrimmedOptionalEnv,
  APPLE_WALLET_SIGNER_CERT: optionalTrimmedOptionalEnv,
  APPLE_WALLET_SIGNER_KEY: optionalTrimmedOptionalEnv,
  APPLE_WALLET_WWDR: optionalTrimmedOptionalEnv,
  /**
   * Forwarding leads OUT to WeScale's GoHighLevel sub-account — a different
   * account from the GHL_* pair above, which is our own and read-only.
   *
   * Either the inbound-webhook URL from a workflow of theirs, or a private
   * integration token with `contacts.write` plus their location id.
   * WESCALE_GHL_FIELD_IDS is a JSON object mapping a payload key to a GHL
   * custom field id, used only on the token path. All absent means no forward
   * is queued at all, so nothing accumulates before they send credentials.
   */
  /** Kit (MrPassive account) v4 key. Absent = newsletter signups are not pushed to Kit. */
  KIT_API_KEY: optionalTrimmedOptionalEnv,
  WESCALE_GHL_WEBHOOK_URL: optionalTrimmedOptionalEnv,
  WESCALE_GHL_TOKEN: optionalTrimmedOptionalEnv,
  WESCALE_GHL_LOCATION_ID: optionalTrimmedOptionalEnv,
  WESCALE_GHL_FIELD_IDS: optionalTrimmedOptionalEnv,
  /**
   * Metricool REST API: the user token (sent as X-Mc-Auth), the account's
   * userId and the brands' blogIds (comma list; the single BLOG_ID is the
   * fallback). Read-only use. Absent means the metricool-posts connector
   * records "skipped".
   */
  METRICOOL_API_KEY: optionalTrimmedOptionalEnv,
  METRICOOL_USER_ID: optionalTrimmedOptionalEnv,
  METRICOOL_BLOG_ID: optionalTrimmedOptionalEnv,
  METRICOOL_BLOG_IDS: optionalTrimmedOptionalEnv,
  /**
   * Meta Marketing API (read-only use): a system-user token and the ad
   * account id. When set, Meta ad spend comes from Meta directly instead of
   * Metricool, whose Meta link stalled on 2026-10-08.
   */
  META_ACCESS_TOKEN: optionalTrimmedOptionalEnv,
  META_AD_ACCOUNT_ID: optionalTrimmedOptionalEnv,
  /**
   * YouTube Analytics as the channel owner: a Desktop-app OAuth client and
   * the refresh token from scripts/youtube-oauth-token.mjs. Absent means the
   * youtube-analytics connector records "skipped".
   */
  GOOGLE_OAUTH_CLIENT_ID: optionalTrimmedOptionalEnv,
  GOOGLE_OAUTH_CLIENT_SECRET: optionalTrimmedOptionalEnv,
  YOUTUBE_REFRESH_TOKEN: optionalTrimmedOptionalEnv,
  CLOSE_API_KEY: optionalTrimmedOptionalEnv,
  CLOSE_API_BASE_URL: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_STATUS_ID: optionalTrimmedOptionalEnv,
  /**
   * Off unless it is exactly "true". Gates the incoming-email activity that
   * puts a no-book lead into Stephen's "Warm Reply - TODAY" smart list, at both
   * the enqueue and the drain. Two reasons it defaults off: the event_type
   * migration is hand-applied to prod, and the activity changes which leads a
   * live setter list matches — that is a switch a human turns on, deliberately,
   * after one test lead has been checked.
   */
  CLOSE_WARM_REPLY_ACTIVITY_ENABLED: optionalTrimmedOptionalEnv,
  /**
   * Kill switch for the 10-minute no-book Slack alert. Default ON; set to the
   * string "false" to stop it. Separate from SLACK_WEBHOOK_URL on purpose, so
   * silencing this alert does not also silence the real lead notifications.
   */
  NO_BOOK_ALERT_ENABLED: optionalTrimmedOptionalEnv,
  /**
   * Lead-facing "you have not booked yet" emails (services/no-book-followup.ts).
   * OFF unless exactly "true": this writes to real leads, so it fails closed.
   */
  SELF_BOOK_FOLLOWUP_ENABLED: optionalTrimmedOptionalEnv,
  /**
   * Postal address printed in the footer of marketing email to leads (CAN-SPAM).
   * A PO box or virtual mailbox, never a personal address. Unset = nothing sends.
   */
  COMPANY_MAILING_ADDRESS: optionalTrimmedOptionalEnv,
  /**
   * Chatbot "give value before the call" behaviour (member story and resource
   * cards, cost video instead of a forced calendar). OFF unless "on" (every
   * chat) or "split" (half, by conversation id). See chatbot/value-first.ts.
   */
  CHATBOT_VALUE_FIRST: optionalTrimmedOptionalEnv,
  /**
   * "on" lets the chat book a call itself (propose_call_time + book_call via
   * Calendly POST /invitees). Needs a token with scheduled_events:write.
   * OFF unless exactly "on". See chatbot/book-call.ts.
   */
  CHATBOT_DIRECT_BOOKING: optionalTrimmedOptionalEnv,
  /** "on" runs the email follow-up agent (chatbot/email-agent). OFF otherwise. */
  CHATBOT_EMAIL_AGENT: optionalTrimmedOptionalEnv,
  /** Comma-separated emails the agent may write to. Empty = nobody (fail closed). */
  CHATBOT_EMAIL_ALLOWLIST: optionalTrimmedOptionalEnv,
  /** HMAC key for the signed reply-to address (c-<id>-<sig>@reply.vendingpreneurs.com). */
  CHATBOT_EMAIL_REPLY_SECRET: optionalTrimmedOptionalEnv,
  /** Bearer secret for /api/admin/chatbot-email-followup/run besides CRON_SECRET. */
  CHATBOT_EMAIL_RUN_SECRET: optionalTrimmedOptionalEnv,
  /** Minutes a chat must be quiet before its follow-up email (default 60). */
  CHATBOT_EMAIL_FOLLOWUP_MINUTES: optionalTrimmedOptionalEnv,
  /** Resend (Svix) signing secret of the email.received webhook, whsec_... */
  RESEND_INBOUND_WEBHOOK_SECRET: optionalTrimmedOptionalEnv,
  CLOSE_FOLLOW_UP_ASSIGNED_TO: optionalTrimmedOptionalEnv,
  CLOSE_PHONE_MATCH: optionalTrimmedOptionalEnv,
  CLOSE_QUALIFICATION_STATUS_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_VP_SESSION_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SOURCE_PATH_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LANDING_PATH_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_FIRST_LANDING_URL_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_FIRST_LANDING_PATH_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_FIRST_REFERRER_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LATEST_LANDING_URL_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LATEST_LANDING_PATH_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LATEST_REFERRER_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SOURCE_PAGE_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SOURCE_PAGE_SLUG_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_TARGET_KEYWORD_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SOURCE_BLOCK_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SOURCE_CTA_TRACKING_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_CLICKED_HREF_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_UTM_SOURCE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_UTM_MEDIUM_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_UTM_CAMPAIGN_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_UTM_TERM_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_UTM_CONTENT_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_UTM_SOURCE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_UTM_MEDIUM_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_UTM_CAMPAIGN_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_UTM_TERM_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LEAD_UTM_CONTENT_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_GCLID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_FBCLID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_GBRAID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_WBRAID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_PAID_PLATFORM_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_PAID_SOURCE_KEY_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_CAMPAIGN_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_CAMPAIGN_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_ADSET_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_ADSET_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_AD_GROUP_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_AD_GROUP_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_GROUP_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_GROUP_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_AD_ID_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_AD_NAME_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_EXPERIMENT_KEY_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_VARIANT_KEY_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_SCORE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_BAND_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_STATE_MARKET_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_BUSINESS_STAGE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_BUDGET_RANGE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_AVAILABLE_CAPITAL_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_PURCHASE_TIMELINE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LOCATION_STATUS_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_MACHINE_GOAL_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_PRIMARY_GOAL_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_CONSENT_STATUS_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_CONTACT_PREFERENCE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_LATEST_COMPLETED_AT_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_ENTRY_SOURCE_FIELD_ID: optionalTrimmedOptionalEnv,
  CLOSE_RESOURCE_TAG_FIELD_ID: optionalTrimmedOptionalEnv,
  OPENAI_API_KEY: optionalEnv,
  OPENAI_SEO_MODEL: optionalTrimmedEnv("gpt-5.5"),
  // LTF V2 $5 playbook (plans/ltf-v2-pdf-ab). Unset = the offer 404s in production.
  PLAYBOOK_GUIDE_LIVE: optionalTrimmedOptionalEnv,
  STRIPE_SECRET_KEY: optionalTrimmedOptionalEnv,
  STRIPE_WEBHOOK_SECRET: optionalTrimmedOptionalEnv,
  STRIPE_PLAYBOOK_PRICE_ID: optionalTrimmedOptionalEnv,
  PLAYBOOK_PDF_OBJECT: optionalTrimmedOptionalEnv,
  LTF_SUPPORT_EMAIL: optionalTrimmedOptionalEnv,
  /** ?promo=<this> on the offer shows Stripe's promo-code field (test codes). */
  LTF_PROMO_LINK_KEY: optionalTrimmedOptionalEnv,
  VERCEL_ENV: optionalTrimmedOptionalEnv,
  OPENAI_SEO_REASONING_EFFORT: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .enum(["none", "minimal", "low", "medium", "high", "xhigh"])
      .default("medium"),
  ),
});

const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  LEAD_NOTIFICATION_TO: process.env.LEAD_NOTIFICATION_TO,
  LEAD_NOTIFICATION_FROM: process.env.LEAD_NOTIFICATION_FROM,
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
  LEAD_NOTIFICATION_SUBJECT_PREFIX:
    process.env.LEAD_NOTIFICATION_SUBJECT_PREFIX,
  SLACK_WEBHOOK_URL: process.env.SLACK_WEBHOOK_URL,
  MONEY_PAGE_INGEST_URL: process.env.MONEY_PAGE_INGEST_URL,
  MONEY_PAGE_SECRET: process.env.MONEY_PAGE_SECRET,
  NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN:
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  CRON_SECRET: process.env.CRON_SECRET,
  REPORTING_API_KEY: process.env.REPORTING_API_KEY,
  CALENDLY_WEBHOOK_SIGNING_KEY: process.env.CALENDLY_WEBHOOK_SIGNING_KEY,
  CALENDLY_API_TOKEN: process.env.CALENDLY_API_TOKEN,
  WEBINAR_INGEST_SECRET: process.env.WEBINAR_INGEST_SECRET,
  MANYCHAT_INGEST_SECRET: process.env.MANYCHAT_INGEST_SECRET,
  GOOGLE_ADS_SYNC_SECRET: process.env.GOOGLE_ADS_SYNC_SECRET,
  GOOGLE_ADS_BOOKED_CALL_WEBHOOK_URL:
    process.env.GOOGLE_ADS_BOOKED_CALL_WEBHOOK_URL,
  MANYCHAT_API_KEY: process.env.MANYCHAT_API_KEY,
  MANYCHAT_API_KEY_MIKE: process.env.MANYCHAT_API_KEY_MIKE,
  MANYCHAT_API_KEY_ANTHONY: process.env.MANYCHAT_API_KEY_ANTHONY,
  BITLY_ACCESS_TOKEN: process.env.BITLY_ACCESS_TOKEN,
  BITLY_GROUP_GUID: process.env.BITLY_GROUP_GUID,
  GA4_SERVICE_ACCOUNT_JSON: process.env.GA4_SERVICE_ACCOUNT_JSON,
  GA4_PROPERTY_ID: process.env.GA4_PROPERTY_ID,
  GSC_SITE_URL: process.env.GSC_SITE_URL,
  DATAFORSEO_LOGIN: process.env.DATAFORSEO_LOGIN,
  DATAFORSEO_PASSWORD: process.env.DATAFORSEO_PASSWORD,
  DATAFORSEO_MONTHLY_BUDGET_USD: process.env.DATAFORSEO_MONTHLY_BUDGET_USD,
  GHL_API_KEY: process.env.GHL_API_KEY,
  GHL_LOCATION_ID: process.env.GHL_LOCATION_ID,
  GHL_WRITE_TOKEN: process.env.GHL_WRITE_TOKEN,
  MASTERCLASS_SESSION_SECRET: process.env.MASTERCLASS_SESSION_SECRET,
  ANTHONY_ZOOM_ACCOUNT_ID: process.env.ANTHONY_ZOOM_ACCOUNT_ID,
  ANTHONY_ZOOM_CLIENT_ID: process.env.ANTHONY_ZOOM_CLIENT_ID,
  ANTHONY_ZOOM_CLIENT_SECRET: process.env.ANTHONY_ZOOM_CLIENT_SECRET,
  MASTERCLASS_CAL_SECRET: process.env.MASTERCLASS_CAL_SECRET,
  GHL_CALENDAR_LINK_FIELD_ID: process.env.GHL_CALENDAR_LINK_FIELD_ID,
  GOOGLE_WALLET_ISSUER_ID: process.env.GOOGLE_WALLET_ISSUER_ID,
  GOOGLE_WALLET_SA_KEY: process.env.GOOGLE_WALLET_SA_KEY,
  GOOGLE_WALLET_ROLLOUT_PERCENT: process.env.GOOGLE_WALLET_ROLLOUT_PERCENT,
  APPLE_WALLET_PASS_TYPE_ID: process.env.APPLE_WALLET_PASS_TYPE_ID,
  APPLE_WALLET_TEAM_ID: process.env.APPLE_WALLET_TEAM_ID,
  APPLE_WALLET_SIGNER_CERT: process.env.APPLE_WALLET_SIGNER_CERT,
  APPLE_WALLET_SIGNER_KEY: process.env.APPLE_WALLET_SIGNER_KEY,
  APPLE_WALLET_WWDR: process.env.APPLE_WALLET_WWDR,
  KIT_API_KEY: process.env.KIT_API_KEY,
  WESCALE_GHL_WEBHOOK_URL: process.env.WESCALE_GHL_WEBHOOK_URL,
  WESCALE_GHL_TOKEN: process.env.WESCALE_GHL_TOKEN,
  WESCALE_GHL_LOCATION_ID: process.env.WESCALE_GHL_LOCATION_ID,
  WESCALE_GHL_FIELD_IDS: process.env.WESCALE_GHL_FIELD_IDS,
  METRICOOL_API_KEY: process.env.METRICOOL_API_KEY,
  METRICOOL_USER_ID: process.env.METRICOOL_USER_ID,
  METRICOOL_BLOG_ID: process.env.METRICOOL_BLOG_ID,
  METRICOOL_BLOG_IDS: process.env.METRICOOL_BLOG_IDS,
  META_ACCESS_TOKEN: process.env.META_ACCESS_TOKEN,
  META_AD_ACCOUNT_ID: process.env.META_AD_ACCOUNT_ID,
  GOOGLE_OAUTH_CLIENT_ID: process.env.GOOGLE_OAUTH_CLIENT_ID,
  GOOGLE_OAUTH_CLIENT_SECRET: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
  YOUTUBE_REFRESH_TOKEN: process.env.YOUTUBE_REFRESH_TOKEN,
  CLOSE_API_KEY: process.env.CLOSE_API_KEY,
  CLOSE_API_BASE_URL: process.env.CLOSE_API_BASE_URL,
  CLOSE_LEAD_STATUS_ID: process.env.CLOSE_LEAD_STATUS_ID,
  CLOSE_WARM_REPLY_ACTIVITY_ENABLED:
    process.env.CLOSE_WARM_REPLY_ACTIVITY_ENABLED,
  NO_BOOK_ALERT_ENABLED: process.env.NO_BOOK_ALERT_ENABLED,
  SELF_BOOK_FOLLOWUP_ENABLED: process.env.SELF_BOOK_FOLLOWUP_ENABLED,
  COMPANY_MAILING_ADDRESS: process.env.COMPANY_MAILING_ADDRESS,
  CHATBOT_VALUE_FIRST: process.env.CHATBOT_VALUE_FIRST,
  CHATBOT_DIRECT_BOOKING: process.env.CHATBOT_DIRECT_BOOKING,
  CHATBOT_EMAIL_AGENT: process.env.CHATBOT_EMAIL_AGENT,
  CHATBOT_EMAIL_ALLOWLIST: process.env.CHATBOT_EMAIL_ALLOWLIST,
  CHATBOT_EMAIL_REPLY_SECRET: process.env.CHATBOT_EMAIL_REPLY_SECRET,
  CHATBOT_EMAIL_RUN_SECRET: process.env.CHATBOT_EMAIL_RUN_SECRET,
  CHATBOT_EMAIL_FOLLOWUP_MINUTES: process.env.CHATBOT_EMAIL_FOLLOWUP_MINUTES,
  RESEND_INBOUND_WEBHOOK_SECRET: process.env.RESEND_INBOUND_WEBHOOK_SECRET,
  CLOSE_FOLLOW_UP_ASSIGNED_TO: process.env.CLOSE_FOLLOW_UP_ASSIGNED_TO,
  CLOSE_PHONE_MATCH: process.env.CLOSE_PHONE_MATCH,
  CLOSE_QUALIFICATION_STATUS_FIELD_ID:
    process.env.CLOSE_QUALIFICATION_STATUS_FIELD_ID,
  CLOSE_VP_SESSION_ID_FIELD_ID: process.env.CLOSE_VP_SESSION_ID_FIELD_ID,
  CLOSE_SOURCE_PATH_FIELD_ID: process.env.CLOSE_SOURCE_PATH_FIELD_ID,
  CLOSE_LANDING_PATH_FIELD_ID: process.env.CLOSE_LANDING_PATH_FIELD_ID,
  CLOSE_FIRST_LANDING_URL_FIELD_ID:
    process.env.CLOSE_FIRST_LANDING_URL_FIELD_ID,
  CLOSE_FIRST_LANDING_PATH_FIELD_ID:
    process.env.CLOSE_FIRST_LANDING_PATH_FIELD_ID,
  CLOSE_FIRST_REFERRER_FIELD_ID: process.env.CLOSE_FIRST_REFERRER_FIELD_ID,
  CLOSE_LATEST_LANDING_URL_FIELD_ID:
    process.env.CLOSE_LATEST_LANDING_URL_FIELD_ID,
  CLOSE_LATEST_LANDING_PATH_FIELD_ID:
    process.env.CLOSE_LATEST_LANDING_PATH_FIELD_ID,
  CLOSE_LATEST_REFERRER_FIELD_ID: process.env.CLOSE_LATEST_REFERRER_FIELD_ID,
  CLOSE_SOURCE_PAGE_ID_FIELD_ID: process.env.CLOSE_SOURCE_PAGE_ID_FIELD_ID,
  CLOSE_SOURCE_PAGE_SLUG_FIELD_ID: process.env.CLOSE_SOURCE_PAGE_SLUG_FIELD_ID,
  CLOSE_TARGET_KEYWORD_FIELD_ID: process.env.CLOSE_TARGET_KEYWORD_FIELD_ID,
  CLOSE_SOURCE_BLOCK_ID_FIELD_ID: process.env.CLOSE_SOURCE_BLOCK_ID_FIELD_ID,
  CLOSE_SOURCE_CTA_TRACKING_NAME_FIELD_ID:
    process.env.CLOSE_SOURCE_CTA_TRACKING_NAME_FIELD_ID,
  CLOSE_CLICKED_HREF_FIELD_ID: process.env.CLOSE_CLICKED_HREF_FIELD_ID,
  CLOSE_UTM_SOURCE_FIELD_ID: process.env.CLOSE_UTM_SOURCE_FIELD_ID,
  CLOSE_UTM_MEDIUM_FIELD_ID: process.env.CLOSE_UTM_MEDIUM_FIELD_ID,
  CLOSE_UTM_CAMPAIGN_FIELD_ID: process.env.CLOSE_UTM_CAMPAIGN_FIELD_ID,
  CLOSE_UTM_TERM_FIELD_ID: process.env.CLOSE_UTM_TERM_FIELD_ID,
  CLOSE_UTM_CONTENT_FIELD_ID: process.env.CLOSE_UTM_CONTENT_FIELD_ID,
  CLOSE_LEAD_UTM_SOURCE_FIELD_ID: process.env.CLOSE_LEAD_UTM_SOURCE_FIELD_ID,
  CLOSE_LEAD_UTM_MEDIUM_FIELD_ID: process.env.CLOSE_LEAD_UTM_MEDIUM_FIELD_ID,
  CLOSE_LEAD_UTM_CAMPAIGN_FIELD_ID:
    process.env.CLOSE_LEAD_UTM_CAMPAIGN_FIELD_ID,
  CLOSE_LEAD_UTM_TERM_FIELD_ID: process.env.CLOSE_LEAD_UTM_TERM_FIELD_ID,
  CLOSE_LEAD_UTM_CONTENT_FIELD_ID: process.env.CLOSE_LEAD_UTM_CONTENT_FIELD_ID,
  CLOSE_GCLID_FIELD_ID: process.env.CLOSE_GCLID_FIELD_ID,
  CLOSE_FBCLID_FIELD_ID: process.env.CLOSE_FBCLID_FIELD_ID,
  CLOSE_GBRAID_FIELD_ID: process.env.CLOSE_GBRAID_FIELD_ID,
  CLOSE_WBRAID_FIELD_ID: process.env.CLOSE_WBRAID_FIELD_ID,
  CLOSE_PAID_PLATFORM_FIELD_ID: process.env.CLOSE_PAID_PLATFORM_FIELD_ID,
  CLOSE_PAID_SOURCE_KEY_FIELD_ID: process.env.CLOSE_PAID_SOURCE_KEY_FIELD_ID,
  CLOSE_CAMPAIGN_ID_FIELD_ID: process.env.CLOSE_CAMPAIGN_ID_FIELD_ID,
  CLOSE_CAMPAIGN_NAME_FIELD_ID: process.env.CLOSE_CAMPAIGN_NAME_FIELD_ID,
  CLOSE_ADSET_ID_FIELD_ID: process.env.CLOSE_ADSET_ID_FIELD_ID,
  CLOSE_ADSET_NAME_FIELD_ID: process.env.CLOSE_ADSET_NAME_FIELD_ID,
  CLOSE_AD_GROUP_ID_FIELD_ID: process.env.CLOSE_AD_GROUP_ID_FIELD_ID,
  CLOSE_AD_GROUP_NAME_FIELD_ID: process.env.CLOSE_AD_GROUP_NAME_FIELD_ID,
  CLOSE_GROUP_ID_FIELD_ID: process.env.CLOSE_GROUP_ID_FIELD_ID,
  CLOSE_GROUP_NAME_FIELD_ID: process.env.CLOSE_GROUP_NAME_FIELD_ID,
  CLOSE_AD_ID_FIELD_ID: process.env.CLOSE_AD_ID_FIELD_ID,
  CLOSE_AD_NAME_FIELD_ID: process.env.CLOSE_AD_NAME_FIELD_ID,
  CLOSE_EXPERIMENT_KEY_FIELD_ID: process.env.CLOSE_EXPERIMENT_KEY_FIELD_ID,
  CLOSE_VARIANT_KEY_FIELD_ID: process.env.CLOSE_VARIANT_KEY_FIELD_ID,
  CLOSE_SCORE_FIELD_ID: process.env.CLOSE_SCORE_FIELD_ID,
  CLOSE_BAND_FIELD_ID: process.env.CLOSE_BAND_FIELD_ID,
  CLOSE_STATE_MARKET_FIELD_ID: process.env.CLOSE_STATE_MARKET_FIELD_ID,
  CLOSE_BUSINESS_STAGE_FIELD_ID: process.env.CLOSE_BUSINESS_STAGE_FIELD_ID,
  CLOSE_BUDGET_RANGE_FIELD_ID: process.env.CLOSE_BUDGET_RANGE_FIELD_ID,
  CLOSE_AVAILABLE_CAPITAL_FIELD_ID:
    process.env.CLOSE_AVAILABLE_CAPITAL_FIELD_ID,
  CLOSE_PURCHASE_TIMELINE_FIELD_ID:
    process.env.CLOSE_PURCHASE_TIMELINE_FIELD_ID,
  CLOSE_LOCATION_STATUS_FIELD_ID: process.env.CLOSE_LOCATION_STATUS_FIELD_ID,
  CLOSE_MACHINE_GOAL_FIELD_ID: process.env.CLOSE_MACHINE_GOAL_FIELD_ID,
  CLOSE_PRIMARY_GOAL_FIELD_ID: process.env.CLOSE_PRIMARY_GOAL_FIELD_ID,
  CLOSE_CONSENT_STATUS_FIELD_ID: process.env.CLOSE_CONSENT_STATUS_FIELD_ID,
  CLOSE_CONTACT_PREFERENCE_FIELD_ID:
    process.env.CLOSE_CONTACT_PREFERENCE_FIELD_ID,
  CLOSE_LATEST_COMPLETED_AT_FIELD_ID:
    process.env.CLOSE_LATEST_COMPLETED_AT_FIELD_ID,
  CLOSE_ENTRY_SOURCE_FIELD_ID: process.env.CLOSE_ENTRY_SOURCE_FIELD_ID,
  CLOSE_RESOURCE_TAG_FIELD_ID: process.env.CLOSE_RESOURCE_TAG_FIELD_ID,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_SEO_MODEL: process.env.OPENAI_SEO_MODEL,
  OPENAI_SEO_REASONING_EFFORT: process.env.OPENAI_SEO_REASONING_EFFORT,
  PLAYBOOK_GUIDE_LIVE: process.env.PLAYBOOK_GUIDE_LIVE,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  STRIPE_PLAYBOOK_PRICE_ID: process.env.STRIPE_PLAYBOOK_PRICE_ID,
  PLAYBOOK_PDF_OBJECT: process.env.PLAYBOOK_PDF_OBJECT,
  LTF_SUPPORT_EMAIL: process.env.LTF_SUPPORT_EMAIL,
  LTF_PROMO_LINK_KEY: process.env.LTF_PROMO_LINK_KEY,
  VERCEL_ENV: process.env.VERCEL_ENV,
});

if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error.flatten());
  throw new Error("Invalid environment variables");
}

export const config = parsed.data;

export const publicConfig = {
  siteUrl: config.NEXT_PUBLIC_SITE_URL ?? "https://www.vendingpreneurs.com",
} as const;
