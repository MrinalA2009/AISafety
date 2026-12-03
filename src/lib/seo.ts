/** Public origin and base path of the deployed site (GitHub Pages project site). */
export const SITE_ORIGIN = "https://mrinala2009.github.io";
export const SITE_BASE = "/AISafety";
export const SITE_URL = SITE_ORIGIN + SITE_BASE;
export const SITE_NAME = "Ethos.AI";
export const OG_IMAGE = `${SITE_URL}/og.png`;

type SeoInput = {
  /** Route path with leading and trailing slash, e.g. "/impact/". Use "/" for home. */
  path: string;
  title: string;
  description: string;
  /** Absolute image URL; defaults to the shared card */
  image?: string;
  type?: "website" | "article";
  /** Optional structured data, serialised into a JSON-LD script tag */
  jsonLd?: Record<string, unknown>;
};

/**
 * Builds the title, description, canonical, Open Graph, and Twitter tags for a
 * route in one place so every page has the same complete set.
 */
export function seo({ path, title, description, image = OG_IMAGE, type = "website", jsonLd }: SeoInput) {
  const url = SITE_URL + (path === "/" ? "/" : path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      ...(jsonLd ? [{ "script:ld+json": jsonLd }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
