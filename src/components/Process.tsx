import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/process.css";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We clarify your goals, users, workflows, and the core business problem before writing a single line of code.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We map the right structure, interface direction, technical stack, and integrations so the build stays focused.",
  },
  {
    number: "03",
    title: "Engineer",
    description:
      "We develop the product with attention to performance, responsiveness, maintainability, and clean execution.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We review every detail together, refine what matters, and prepare your website or system for deployment.",
  },
];

function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 960px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, mobile } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reduced: boolean;
        };

        if (!desktop && !mobile) {
          gsap.set("[data-process-reveal]", { clearProps: "all", opacity: 1 });
          gsap.set("[data-process-progress]", { scaleX: 1, scaleY: 1 });
          return;
        }

        gsap.from("[data-process-heading]", {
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

        if (desktop) {
          gsap.fromTo(
            "[data-process-progress]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: trackRef.current,
                start: "top 78%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            }
          );
        } else {
          gsap.fromTo(
            "[data-process-progress]",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: trackRef.current,
                start: "top 82%",
                end: "bottom 60%",
                scrub: 0.5,
              },
            }
          );
        }

        gsap.from("[data-process-step]", {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: trackRef.current,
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
    <section className="process" id="process" ref={sectionRef}>
      <div className="container">
        <div className="process-header">
          <div
            className="eyebrow"
            data-process-heading
            data-process-reveal
          >
            <span className="eyebrow-dot" />
            <span>How We Work</span>
          </div>

          <h2
            className="process-title"
            data-process-heading
            data-process-reveal
          >
            From idea{" "}
            <span>to finished product.</span>
          </h2>

          <p
            className="process-lead"
            data-process-heading
            data-process-reveal
          >
            A transparent four-stage workflow designed to keep every project
            structured, collaborative, and moving smoothly toward launch.
          </p>
        </div>

        <div className="process-timeline" ref={trackRef}>
          {/* Connected progress rail */}
          <div className="process-rail" aria-hidden="true">
            <div className="process-rail-fill" data-process-progress />
          </div>

          <div className="process-steps">
            {processSteps.map((step) => (
              <article
                className="process-step"
                key={step.number}
                data-process-step
                data-process-reveal
              >
                <div className="process-node-row">
                  <span className="process-node" aria-hidden="true">
                    <span className="process-node-dot" />
                  </span>
                  <span className="process-step-num">{step.number}</span>
                </div>

                <div className="process-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
