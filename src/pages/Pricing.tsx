import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Plus,
  Sparkles,
  Workflow,
} from "lucide-react";
import "../styles/pricing.css";

gsap.registerPlugin(ScrollTrigger);

type Currency = "INR" | "USD";

interface PackageItem {
  id: string;
  index: string;
  name: string;
  description: string;
  inr: string;
  usd: string;
  featured?: boolean;
}

const websitePackages: PackageItem[] = [
  {
    id: "landing-page",
    index: "01",
    name: "Landing Page",
    description: "A focused single-page website built to present an offer clearly and capture inquiries.",
    inr: "₹7,999",
    usd: "$149",
  },
  {
    id: "portfolio-website",
    index: "02",
    name: "Portfolio Website",
    description: "A refined showcase designed to highlight your work, projects, and capabilities.",
    inr: "₹11,999",
    usd: "$199",
  },
  {
    id: "personal-website",
    index: "03",
    name: "Personal Website",
    description: "A clean personal presence for founders, creators, consultants, and professionals.",
    inr: "₹12,999",
    usd: "$229",
  },
  {
    id: "business-website",
    index: "04",
    name: "Business Website",
    description: "A complete multi-page website structured to build trust and drive business inquiries.",
    inr: "₹17,999",
    usd: "$299",
    featured: true,
  },
  {
    id: "industry-website",
    index: "05",
    name: "Industry Website",
    description: "Structured website presentation for manufacturing, service, and sector-specific businesses.",
    inr: "₹19,999",
    usd: "$349",
  },
  {
    id: "restaurant-hotel",
    index: "06",
    name: "Restaurant / Hotel Website",
    description: "An inviting visual experience for menus, rooms, location details, and direct inquiries.",
    inr: "₹21,999",
    usd: "$399",
  },
  {
    id: "healthcare-website",
    index: "07",
    name: "Healthcare Website",
    description: "Clear, accessible layouts for clinics, practitioners, and healthcare services.",
    inr: "₹22,999",
    usd: "$399",
  },
  {
    id: "educational-website",
    index: "08",
    name: "Educational Website",
    description: "Organized multi-section websites for institutions, courses, and learning platforms.",
    inr: "₹24,999",
    usd: "$449",
  },
  {
    id: "real-estate-website",
    index: "09",
    name: "Real Estate Website",
    description: "Modern property presentation tailored for listings, developments, and buyer inquiries.",
    inr: "₹29,999",
    usd: "$499",
  },
  {
    id: "corporate-website",
    index: "10",
    name: "Corporate Website",
    description: "A comprehensive digital presence built for established teams and growing organizations.",
    inr: "₹34,999",
    usd: "$599",
    featured: true,
  },
];

const standardInclusions = [
  "Planning and sitemap",
  "UI/UX design",
  "Responsive development",
  "Basic forms and SEO",
  "Social links",
  "Testing",
  "Deployment assistance",
  "Project handover",
];

const optionalAddons = [
  { name: "Additional page", price: "₹1,000" },
  { name: "CMS integration", price: "₹3,000" },
  { name: "Advanced form", price: "₹1,500" },
  { name: "Booking system", price: "₹5,000" },
];

const customServices = [
  {
    title: "AI Solutions",
    description:
      "Intelligent assistants, document workflows, and practical AI features integrated into your product or operations.",
    Icon: Sparkles,
  },
  {
    title: "Workflow Automation",
    description:
      "Connected pipelines that automate repetitive tasks across your existing tools and business processes.",
    Icon: Workflow,
  },
  {
    title: "Custom Software",
    description:
      "Purpose-built web applications, dashboards, and internal tools scoped around your exact requirements.",
    Icon: Code2,
  },
];

function Pricing() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { motionOk } = context.conditions as { motionOk: boolean };

        if (!motionOk) {
          gsap.set("[data-pricing-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-pricing-hero]", {
          y: 22,
          opacity: 0,
          duration: 0.78,
          ease: "expo.out",
          stagger: 0.08,
        });

        gsap.from("[data-pricing-card]", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.045,
          scrollTrigger: {
            trigger: ".pricing-grid",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-pricing-block]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".pricing-extras",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from("[data-pricing-custom]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".pricing-custom-grid",
            start: "top 86%",
            once: true,
          },
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, []);

  return (
    <main className="pricing-page" ref={pageRef}>
      {/* Hero Header */}
      <section className="pricing-hero">
        <div className="container">
          <a href="/" className="pricing-back-link" data-pricing-hero data-pricing-reveal>
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="pricing-hero-row">
            <div className="pricing-hero-copy">
              <div className="eyebrow" data-pricing-hero data-pricing-reveal>
                <span className="eyebrow-dot" />
                <span>Pricing &amp; Packages</span>
              </div>

              <h1 className="pricing-title" data-pricing-hero data-pricing-reveal>
                Clear, transparent{" "}
                <span>website packages.</span>
              </h1>

              <p className="pricing-lead" data-pricing-hero data-pricing-reveal>
                Every new development package includes planning, UI/UX design,
                responsive development, testing, and handover. Project-specific
                requirements are delivered in one consolidated quotation.
              </p>
            </div>

            {/* Currency Toggle */}
            <div
              className="pricing-currency-wrap"
              data-pricing-hero
              data-pricing-reveal
            >
              <span className="pricing-currency-label">Display currency</span>
              <div
                className="pricing-currency-switch"
                role="group"
                aria-label="Select pricing currency"
              >
                <button
                  type="button"
                  className={`pricing-currency-btn ${currency === "INR" ? "is-active" : ""}`}
                  aria-pressed={currency === "INR"}
                  onClick={() => setCurrency("INR")}
                >
                  INR (₹)
                </button>
                <button
                  type="button"
                  className={`pricing-currency-btn ${currency === "USD" ? "is-active" : ""}`}
                  aria-pressed={currency === "USD"}
                  onClick={() => setCurrency("USD")}
                >
                  USD ($)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Website Packages Grid */}
      <section className="pricing-packages" aria-labelledby="packages-heading">
        <div className="container">
          <div className="pricing-section-head">
            <h2 id="packages-heading">Website Development Packages</h2>
            <p>
              Showing {currency === "INR" ? "India (INR)" : "International (USD)"} pricing.
              Both regional rates are listed on every package.
            </p>
          </div>

          <div className="pricing-grid">
            {websitePackages.map((pkg) => {
              const primaryPrice = currency === "INR" ? pkg.inr : pkg.usd;
              const secondaryPrice = currency === "INR" ? pkg.usd : pkg.inr;
              const secondaryLabel = currency === "INR" ? "International" : "India";

              return (
                <article
                  key={pkg.id}
                  className={`pricing-card ${pkg.featured ? "pricing-card--featured" : ""}`}
                  data-pricing-card
                  data-pricing-reveal
                >
                  <div className="pricing-card-top">
                    <span className="pricing-card-index">{pkg.index}</span>
                    {pkg.featured && (
                      <span className="pricing-card-badge">Popular</span>
                    )}
                  </div>

                  <div className="pricing-card-body">
                    <h3>{pkg.name}</h3>
                    <p>{pkg.description}</p>
                  </div>

                  <div className="pricing-card-price">
                    <strong className="pricing-amount">{primaryPrice}</strong>
                    <span className="pricing-alt">
                      {secondaryLabel}: {secondaryPrice}
                    </span>
                  </div>

                  <a
                    href={`/request-a-quote?service=${encodeURIComponent(pkg.name)}`}
                    className="pricing-card-cta"
                  >
                    <span>Request a Quote</span>
                    <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standard Inclusions & Optional Add-ons */}
      <section className="pricing-extras">
        <div className="container">
          <div className="pricing-extras-grid">
            {/* Standard Inclusions */}
            <div
              className="pricing-panel"
              data-pricing-block
              data-pricing-reveal
            >
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                <span>Included With Every Package</span>
              </div>

              <h2 className="pricing-panel-title">Standard inclusions</h2>
              <p className="pricing-panel-copy">
                UI/UX design and core engineering essentials are built into all
                new website development packages.
              </p>

              <ul className="pricing-inclusions-list">
                {standardInclusions.map((item) => (
                  <li key={item}>
                    <span className="pricing-check-icon" aria-hidden="true">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional Add-ons */}
            <div
              className="pricing-panel"
              data-pricing-block
              data-pricing-reveal
            >
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                <span>Optional Enhancements</span>
              </div>

              <h2 className="pricing-panel-title">Optional add-ons</h2>
              <p className="pricing-panel-copy">
                Extend any website package when your project requires additional
                pages or functionality.
              </p>

              <div className="pricing-addons-list">
                {optionalAddons.map((addon) => (
                  <div className="pricing-addon-row" key={addon.name}>
                    <div className="pricing-addon-name">
                      <span className="pricing-plus-icon" aria-hidden="true">
                        <Plus size={14} strokeWidth={2.2} />
                      </span>
                      <span>{addon.name}</span>
                    </div>
                    <strong className="pricing-addon-price">{addon.price}</strong>
                  </div>
                ))}
              </div>

              <p className="pricing-note">
                Existing website redesigns are scoped and quoted separately. All
                project-specific work is presented in a single consolidated
                quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Quotation Services */}
      <section className="pricing-custom" aria-labelledby="custom-services-heading">
        <div className="container">
          <div className="pricing-section-head">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>Custom Quotation</span>
            </div>
            <h2 id="custom-services-heading">
              Other specialized services
            </h2>
            <p>
              Complex systems and automation projects are scoped individually
              based on your goals and workflows, with one consolidated quotation.
            </p>
          </div>

          <div className="pricing-custom-grid">
            {customServices.map(({ title, description, Icon }) => (
              <article
                className="pricing-custom-card"
                key={title}
                data-pricing-custom
                data-pricing-reveal
              >
                <span className="pricing-custom-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="pricing-custom-footer">
                  <span className="pricing-custom-label">Custom Quote</span>
                  <a
                    href={`/request-a-quote?service=${encodeURIComponent(title)}`}
                    className="pricing-custom-link"
                  >
                    <span>Request a Quote</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Consolidated CTA */}
      <section className="pricing-cta-band">
        <div className="container">
          <div className="pricing-cta-card">
            <div>
              <h2>Need a tailored project quote?</h2>
              <p>
                Tell us about your website, redesign, AI solution, or automation
                requirements and receive one clear, consolidated quotation.
              </p>
            </div>
            <a href="/request-a-quote" className="btn-primary">
              <span>Request a Quote</span>
              <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Pricing;
