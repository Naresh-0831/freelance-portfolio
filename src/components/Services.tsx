import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Globe, Layers, Sparkles, Workflow } from "lucide-react";
import "../styles/services.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites and web applications engineered for clarity, speed, and your specific business goals.",
    tags: ["Websites", "Web Apps", "Responsive UI"],
    Icon: Globe,
    layoutClass: "service-card--wide",
  },
  {
    number: "02",
    title: "AI Solutions",
    description:
      "Practical AI-powered features and intelligent systems designed to solve real operational and customer challenges.",
    tags: ["AI Integration", "Intelligent Systems", "APIs"],
    Icon: Sparkles,
    layoutClass: "service-card--narrow",
  },
  {
    number: "03",
    title: "Workflow Automation",
    description:
      "Automate repetitive processes, connect your existing tools, and reduce manual overhead across day-to-day operations.",
    tags: ["Workflows", "API Integration", "Process Automation"],
    Icon: Workflow,
    layoutClass: "service-card--narrow",
  },
  {
    number: "04",
    title: "Custom Software",
    description:
      "Purpose-built dashboards, internal tools, and digital systems tailored around the exact way your business works.",
    tags: ["Custom Systems", "Dashboards", "Business Tools"],
    Icon: Layers,
    layoutClass: "service-card--wide",
  },
];

function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { motionOk } = context.conditions as { motionOk: boolean };

        if (!motionOk) {
          gsap.set("[data-service-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-services-heading]", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        gsap.from("[data-service-card]", {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: ".services-bento",
            start: "top 82%",
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="container">
        <div className="services-header">
          <div
            className="eyebrow"
            data-services-heading
            data-service-reveal
          >
            <span className="eyebrow-dot" />
            <span>What We Do</span>
          </div>

          <h2
            className="services-title"
            data-services-heading
            data-service-reveal
          >
            Digital solutions{" "}
            <span>built around your goals.</span>
          </h2>

          <p
            className="services-lead"
            data-services-heading
            data-service-reveal
          >
            From high-performing websites to AI-powered systems and connected
            workflows, MN Digital Solutions turns business requirements into
            dependable digital products.
          </p>
        </div>

        <div className="services-bento">
          {services.map(({ number, title, description, tags, Icon, layoutClass }) => (
            <article
              className={`service-card ${layoutClass}`}
              key={number}
              data-service-card
              data-service-reveal
            >
              <div className="service-top">
                <div className="service-meta">
                  <span className="service-number">{number}</span>
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                </div>

                <a
                  href="#contact"
                  className="service-arrow"
                  aria-label={`Inquire about ${title}`}
                >
                  <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>

              <div className="service-content">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>

              <div className="service-tags">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
