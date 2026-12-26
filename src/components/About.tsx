import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import "../styles/about.css";

gsap.registerPlugin(ScrollTrigger);

const pillars = ["Strategy", "Design", "Engineering", "Automation"];

const reasons = [
  {
    number: "01",
    title: "Business-focused",
    description:
      "We focus on the problem your business needs to solve, not just the technology behind it.",
  },
  {
    number: "02",
    title: "Modern development",
    description:
      "Clean, responsive, and maintainable digital products designed for real users.",
  },
  {
    number: "03",
    title: "AI & automation",
    description:
      "Practical ways to apply AI and automation so products and workflows work smarter.",
  },
  {
    number: "04",
    title: "Direct communication",
    description:
      "Clear, transparent communication throughout every stage—from initial idea to final delivery.",
  },
];

function About() {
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
          gsap.set("[data-about-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-about-copy]", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        gsap.from("[data-about-panel]", {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".about-reasons",
            start: "top 84%",
            once: true,
          },
        });

        gsap.from("[data-about-row]", {
          x: 18,
          opacity: 0,
          duration: 0.65,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".reasons-list",
            start: "top 85%",
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <div className="eyebrow" data-about-copy data-about-reveal>
              <span className="eyebrow-dot" />
              <span>About MN Digital Solutions</span>
            </div>

            <h2
              className="about-title"
              data-about-copy
              data-about-reveal
            >
              We don&apos;t just build websites.{" "}
              <span>We build solutions around real business needs.</span>
            </h2>

            <p
              className="about-paragraph"
              data-about-copy
              data-about-reveal
            >
              MN Digital Solutions focuses on creating modern digital products
              that are useful, reliable, and built with purpose. We combine web
              development, AI, and workflow automation to turn ideas and
              operational requirements into practical software.
            </p>

            <p
              className="about-paragraph"
              data-about-copy
              data-about-reveal
            >
              Whether you need a business website, a custom web application, an
              AI-powered feature, or a connected workflow, our approach stays
              straightforward—understand the problem first, then engineer the
              right solution.
            </p>

            <div
              className="about-pillars"
              aria-label="Core focus areas"
              data-about-copy
              data-about-reveal
            >
              {pillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>
          </div>

          <div
            className="about-reasons"
            data-about-panel
            data-about-reveal
          >
            <div className="about-reasons-heading">
              <span>Why Work With Us</span>
              <span className="about-reasons-accent" aria-hidden="true" />
            </div>

            <div className="reasons-list">
              {reasons.map((reason) => (
                <div
                  className="reason-item"
                  key={reason.number}
                  data-about-row
                  data-about-reveal
                >
                  <span className="reason-number">{reason.number}</span>

                  <div className="reason-content">
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>

                  <span className="reason-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={1.9} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
