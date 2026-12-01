import { BASE_PATH } from "./basePath";

/**
 * Partner logos, keyed by advertiser_id (lowercase). The images are the profile
 * pictures the kitchen-social dashboard already pulls from each partner's
 * Instagram (Meta Business Discovery) and archives to Supabase Storage — so they
 * stay the brand's *current* logo and we don't re-host or hunt them ourselves.
 *
 * Public bucket URL: <SUPABASE_URL>/storage/v1/object/public/thumbnails/avatars/<slug>.jpg
 * The slug is kitchen-social's partner-name slug, which usually differs from our
 * advertiser_id — hence this explicit map. Brands without an entry (e.g. SLAMIT —
 * its IG lookup failed) render with no logo, handled by the caller. Entries
 * starting with "/" are files in this app's public/ folder (Mark: cropped from
 * markpickleball.com's share image, since its IG lookup failed too; Enhance: the site icon, since its IG avatar was a different brand).
 */
const LOGO_BASE =
  "https://slcdlyvalgfzldluorre.supabase.co/storage/v1/object/public/thumbnails/avatars";

/** advertiser_id (lowercase) → logo filename in the bucket. */
const LOGO_FILE: Record<string, string> = {
  "11six24": "/logos/11six24.jpg",
  aireo: "/logos/aireo.jpg",
  "bread-butter": "/logos/bread-butter.jpg",
  chorus: "/logos/chorus.jpg",
  crbn: "/logos/crbn.jpg",
  daps: "/logos/daps.jpg",
  diadem: "/logos/diadem.jpg",
  dominator: "/logos/dominator.jpg",
  engage: "/logos/engage.jpg",
  enhance: "/logos/enhance.png",
  erne: "/logos/erne.jpg",
  flik: "/logos/flik.jpg",
  franklin: "/logos/franklin.jpg",
  friday: "/logos/friday.jpg",
  gearbox: "/logos/gearbox.jpg",
  gherkin: "/logos/gherkin.jpg",
  "goaffpro-forwrd": "/logos/forwrd.jpg",
  forwrd: "/logos/forwrd.jpg",
  gruvn: "/logos/gruvn.jpg",
  head: "/logos/head.jpg",
  holbrook: "/logos/holbrook.jpg",
  honcho: "/logos/honcho.jpg",
  honolulu: "/logos/honolulu.jpg",
  joola: "/logos/joola.jpg",
  jpritchard: "/logos/j-pritchard.jpg",
  "joola-bundles": "/logos/joola.jpg",
  kitchenblockers: "/logos/kitchen-blockers.jpg",
  luzz: "/logos/luzz.jpg",
  mark: "/logos/mark.jpg",
  bodhi: "/logos/bodhi.png", // its Instagram profile picture, from the store
  wringerwear: "/logos/wringerwear.jpg",
  pilla: "/logos/pilla.jpg", // its site logo (no Instagram found)
  pickleballcentral: "/logos/pickleballcentral.png", // site icon
  witness: "/logos/witness.png", // site icon
  stria: "/logos/stria.png", // from its Shopify Collabs brand card (not a kitchen-social partner)
  neonic: "/logos/neonic.jpg",
  nox: "/logos/nox.jpg",
  paddletek: "/logos/paddletek.jpg",
  pickleballapes: "/logos/pickleball-apes.jpg",
  pickleballgetaways: "/logos/pickleball-getaways.jpg",
  proton: "/logos/proton.jpg",
  "rpm-pickleball": "/logos/rpm.jpg",
  selkirk: "/logos/selkirk.jpg",
  sixzero: "/logos/six-zero.jpg",
  slyce: "/logos/slyce.jpg",
  speedup: "/logos/speedup.jpg",
  thrive: "/logos/thrive.jpg",
  tonyroig: "/logos/tonyroig.jpg",
  udrippin: "/logos/udrippin.jpg",
  vatic: "/logos/vatic.jpg",
  volair: "/logos/volair.jpg",
  "warping-point": "/logos/warping-point.jpg",
};

/** Full public logo URL for a brand, or null if we don't have one. */
export function getBrandLogo(advertiserId: string): string | null {
  const file = LOGO_FILE[advertiserId.toLowerCase()];
  if (!file) return null;
  return file.startsWith("/") ? `${BASE_PATH}${file}` : `${LOGO_BASE}/${file}`;
}
