/**
 * The website's addresses and contact details, in one place.
 *
 * SITE_URL: the site's own address (canonical links, sitemap, Open Graph). Set SITE_URL in the
 * host's environment for preview builds. Default: the suggested domain, until Omar picks one.
 *
 * INSTALL_URL: the App Store listing. Empty until the listing is live: every Install button then
 * goes to the "Get notified" section on the home page instead.
 */
import { TUTORIALS_READY } from "../../../app/lib/tutorials";

export const SITE_URL = (process.env.SITE_URL || "https://crotoolbox.com").replace(/\/$/, "");

/** The App Store listing (approved and published 2026-11-30). */
export const INSTALL_URL = "https://apps.shopify.com/cro-toolbox";

/** The support email shown on the support, privacy and terms pages (Cloudflare Email Routing to the app's Gmail). */
export const SUPPORT_EMAIL = "support@crotoolbox.com";
/** General questions and feature requests (Cloudflare Email Routing, like support@). */
export const INFO_EMAIL = "info@crotoolbox.com";
export const FEATURES_EMAIL = "features@crotoolbox.com";

export const SITE_NAME = "CRO Toolbox";
/** Who runs the app (Shopify Partner organization). TODO(Omar): legal name and country. */
export const OPERATOR = "OMC";

/**
 * Social profiles: the footer icons and the Organization schema's sameAs both read this. An empty
 * address hides that icon (and leaves it out of sameAs). Instagram and Facebook from Omar, 2026-11-16.
 */
export const SOCIAL = {
  youtube: "",
  instagram: "https://www.instagram.com/crotoolbox/",
  facebook: "https://www.facebook.com/profile.php?id=61595426730684",
  tiktok: "",
};
export type SocialKey = keyof typeof SOCIAL;

/**
 * Other profiles of CRO Toolbox (directories and company pages). They have no footer icon; the
 * Organization schema lists them in sameAs, which helps search engines and AI assistants tie the
 * profiles to this site. TODO(Omar): paste each address once the profile exists (docs/outreach/profiles.md).
 */
export const PROFILES = {
  shopifyAppStore: "https://apps.shopify.com/cro-toolbox",
  linkedin: "",
  crunchbase: "",
  g2: "",
  capterra: "",
  productHunt: "",
};

export const NOTIFY_HREF = "/#get-notified";
/** Where the "Email me at launch" form posts (the app's server, app/routes/site.notify.tsx; stored in its database). */
export const SIGNUP_URL = "https://cro-toolbox.onrender.com/site/notify";
/** The support reply promise (Omar, 2026-11-16), shown on the support page, pricing and the footer. */
export const SUPPORT_REPLY = "Replies within one day, from the developer.";

/**
 * Search engine verification (Google Search Console, Bing Webmaster Tools): paste the content value
 * of the meta tag each one gives you. Empty = no tag. Verifying through Cloudflare DNS also works.
 */
export const GOOGLE_SITE_VERIFICATION = "";
export const BING_SITE_VERIFICATION = "";

/**
 * IndexNow key: tells Bing (and other IndexNow engines) about new pages within hours. The key file
 * public/<key>.txt holds the same value; .github/workflows/indexnow.yml pings after each deploy.
 */
export const INDEXNOW_KEY = "6f1c2b9e4a7d4c8f9b3e5a1d7c2f8e40";

/**
 * Where an Install button goes. `medium` is the page type (home, pricing…), `campaign` the
 * page slug, so installs per page can be measured in the listing's analytics.
 */
export function installHref(medium: string, campaign: string): string {
  if (!INSTALL_URL) return NOTIFY_HREF;
  const url = new URL(INSTALL_URL);
  url.searchParams.set("utm_source", "crotoolbox_site");
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

export type NavLink = { label: string; href: string; /** A dropdown (desktop) and a section (mobile menu). */ children?: NavLink[] };

/** The Features dropdown: the six areas, then the main features, then everything. Header.astro shows it (AREA_COUNT). */
export const FEATURES_MENU: NavLink[] = [
  { label: "Offers", href: "/features/offers/" },
  { label: "Loyalty", href: "/features/loyalty/" },
  { label: "Tracking & Returns", href: "/features/tracking/" },
  { label: "Section library", href: "/features/library/" },
  { label: "Cart & Checkout", href: "/features/cart/" },
  { label: "Analytics", href: "/features/analytics/" },
  { label: "Upsell", href: "/features/upsell/" },
  { label: "Cross sell", href: "/features/cross-sell/" },
  { label: "Bundles", href: "/features/bundles/" },
  { label: "Discounts", href: "/features/discounts/" },
  { label: "Offers in the cart", href: "/features/cart-offers/" },
  { label: "Reviews", href: "/features/reviews/" },
  { label: "Countdown timers", href: "/features/countdown/" },
  { label: "Sales pop ups", href: "/features/sales-pop/" },
  { label: "All features", href: "/features/" },
];

/** Header menu. Pages are added here as they ship. */
export const NAV: NavLink[] = [
  { label: "Features", href: "/features/", children: FEATURES_MENU },
  { label: "Bundles", href: "/bundles/" },
  { label: "Use cases", href: "/use-cases/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Guides", href: "/blog/" },
];

export const FOOTER: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features/" },
      { label: "Bundles", href: "/bundles/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Compare", href: "/compare/" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Raise order value", href: "/use-cases/raise-average-order-value/" },
      { label: "Beauty brands", href: "/use-cases/bundles-for-beauty-brands/" },
      { label: "Fashion stores", href: "/use-cases/upsells-for-fashion/" },
      { label: "All use cases", href: "/use-cases/" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Help center", href: "/help/" },
      ...(TUTORIALS_READY.length ? [{ label: "Tutorials", href: "/tutorials/" }] : []),
      { label: "Guides", href: "/blog/" },
      { label: "Free tools", href: "/tools/" },
      { label: "Support", href: "/support/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Changelog", href: "/changelog/" },
      { label: "Your data and security", href: "/security/" },
      { label: "Privacy policy", href: "/privacy/" },
      { label: "Terms of service", href: "/terms/" },
    ],
  },
];
