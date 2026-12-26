import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://naresh-digital.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/mn-favicon.png`;
const DIST_DIR = path.resolve(process.cwd(), "dist");
const BASE_HTML_PATH = path.join(DIST_DIR, "index.html");

const routes = [
  {
    route: "/pricing",
    title: "Website Development Pricing India | MN Digital Solutions",
    description:
      "Transparent website development packages for India (INR) and international (USD) clients—landing pages, business, corporate, portfolio sites, and custom AI or automation quotes.",
    breadcrumbName: "Pricing",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Pricing",
              item: `${SITE_URL}/pricing`,
            },
          ],
        },
        {
          "@type": "Service",
          name: "Website Development Packages",
          provider: {
            "@type": "Organization",
            name: "MN Digital Solutions",
            url: `${SITE_URL}/`,
          },
          areaServed: ["Chennai", "India", "Worldwide"],
          url: `${SITE_URL}/pricing`,
        },
      ],
    },
  },
  {
    route: "/request-a-quote",
    title: "Request a Quote | MN Digital Solutions",
    description:
      "Share your project scope, timeline, and requirements to receive a consolidated website development, AI solution, or workflow automation quotation from MN Digital Solutions.",
    breadcrumbName: "Request a Quote",
    schema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Pricing",
          item: `${SITE_URL}/pricing`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Request a Quote",
          item: `${SITE_URL}/request-a-quote`,
        },
      ],
    },
  },
  {
    route: "/privacy-policy",
    title: "Privacy Policy | MN Digital Solutions",
    description:
      "Privacy Policy describing how MN Digital Solutions (Naresh Digital) handles information submitted through this website and enquiries.",
    breadcrumbName: "Privacy Policy",
    schema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Privacy Policy",
          item: `${SITE_URL}/privacy-policy`,
        },
      ],
    },
  },
  {
    route: "/terms-and-conditions",
    title: "Terms & Conditions | MN Digital Solutions",
    description:
      "Terms and Conditions governing the use of MN Digital Solutions website and freelance digital services enquiries.",
    breadcrumbName: "Terms & Conditions",
    schema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Terms & Conditions",
          item: `${SITE_URL}/terms-and-conditions`,
        },
      ],
    },
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildRouteHtml(baseHtml, item) {
  const canonicalUrl = `${SITE_URL}${item.route}`;
  const safeTitle = escapeHtml(item.title);
  const safeDescription = escapeHtml(item.description);

  let html = baseHtml;

  // Title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  // Meta description
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDescription}" />`
  );

  // Canonical
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Open Graph
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDescription}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${DEFAULT_IMAGE}" />`
  );

  // Twitter
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDescription}" />`
  );

  // Replace route JSON-LD block
  const jsonLd = JSON.stringify(item.schema, null, 2);
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`
  );

  return html;
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  throw new Error("dist/index.html not found. Run vite build first.");
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, "utf8");

for (const item of routes) {
  const targetDir = path.join(DIST_DIR, item.route.slice(1));
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, "index.html");
  fs.writeFileSync(targetFile, buildRouteHtml(baseHtml, item), "utf8");
  console.log(`[SEO] Generated ${path.relative(process.cwd(), targetFile)}`);
}
