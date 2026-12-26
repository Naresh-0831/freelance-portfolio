export const SITE_URL = "https://naresh-digital.vercel.app";
export const SITE_NAME = "MN Digital Solutions";
export const DEFAULT_IMAGE = `${SITE_URL}/mn-favicon.png`;

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  robots: string;
  ogType?: string;
}

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  "/": {
    path: "/",
    title: "MN Digital Solutions | Website Development, AI & Automation",
    description:
      "MN Digital Solutions (Naresh Digital) builds modern business websites, web applications, AI solutions, and workflow automation services in Chennai and worldwide.",
    robots: "index, follow",
    ogType: "website",
  },
  "/pricing": {
    path: "/pricing",
    title: "Website Development Pricing India | MN Digital Solutions",
    description:
      "Transparent website development packages for India (INR) and international (USD) clients—landing pages, business, corporate, portfolio sites, and custom AI or automation quotes.",
    robots: "index, follow",
    ogType: "website",
  },
  "/request-a-quote": {
    path: "/request-a-quote",
    title: "Request a Quote | MN Digital Solutions",
    description:
      "Share your project scope, timeline, and requirements to receive a consolidated website development, AI solution, or workflow automation quotation from MN Digital Solutions.",
    robots: "index, follow",
    ogType: "website",
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "Privacy Policy | MN Digital Solutions",
    description:
      "Privacy Policy describing how MN Digital Solutions (Naresh Digital) handles information submitted through this website and enquiries.",
    robots: "index, follow",
    ogType: "website",
  },
  "/terms-and-conditions": {
    path: "/terms-and-conditions",
    title: "Terms & Conditions | MN Digital Solutions",
    description:
      "Terms and Conditions governing the use of MN Digital Solutions website and freelance digital services enquiries.",
    robots: "index, follow",
    ogType: "website",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function applyRouteSeo(pathname: string) {
  if (typeof document === "undefined") return;

  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const config = ROUTE_SEO[normalized] ?? ROUTE_SEO["/"];
  const canonicalUrl =
    config.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${config.path}`;

  document.title = config.title;
  upsertCanonical(canonicalUrl);
  upsertMeta("name", "description", config.description);
  upsertMeta("name", "robots", config.robots);

  upsertMeta("property", "og:title", config.title);
  upsertMeta("property", "og:description", config.description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:type", config.ogType ?? "website");
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:image", DEFAULT_IMAGE);

  upsertMeta("name", "twitter:title", config.title);
  upsertMeta("name", "twitter:description", config.description);
  upsertMeta("name", "twitter:image", DEFAULT_IMAGE);
}
