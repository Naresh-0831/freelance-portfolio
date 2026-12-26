import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Code2, Sparkles, Workflow } from "lucide-react";
import Hero3DScene from "./Hero3DScene";
import "../styles/hero.css";

const capabilities = [
  {
    index: "01",
    title: "Web Development",
    description: "Responsive websites & full-stack applications",
    Icon: Code2,
  },
  {
    index: "02",
    title: "AI Solutions",
    description: "Practical intelligent systems & integrations",
    Icon: Sparkles,
  },
  {
    index: "03",
    title: "Automation",
    description: "Connected workflows that eliminate manual work",
    Icon: Workflow,
  },
];

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { motionOk } = context.conditions as {
          motionOk: boolean;
          reduced: boolean;
        };

        if (!motionOk) {
          gsap.set("[data-hero-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          delay: 0.08,
        });

        tl.from("[data-hero-eyebrow]", {
          y: 16,
          opacity: 0,
          duration: 0.7,
        })
          .from(
            "[data-hero-line]",
            {
              yPercent: 112,
              opacity: 0,
              duration: 0.95,
              stagger: 0.09,
            },
            "-=0.45"
          )
          .from(
            "[data-hero-copy]",
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.58"
          )
          .from(
            "[data-hero-actions]",
            {
              y: 18,
              opacity: 0,
              duration: 0.7,
            },
            "-=0.52"
          )
          .from(
            "[data-hero-panel]",
            {
              y: 30,
              opacity: 0,
              duration: 0.9,
            },
            "-=0.68"
          )
          .from(
            "[data-hero-cap]",
            {
              x: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
            },
            "-=0.52"
          )
          .from(
            "[data-hero-footer]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
            },
            "-=0.4"
          );
      },
      heroRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <Hero3DScene />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-layout">
          <div className="hero-primary">
            <div className="eyebrow hero-eyebrow" data-hero-eyebrow data-hero-reveal>
              <span className="eyebrow-dot" />
              <span>MN Digital Solutions &mdash; Available for projects</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-line-mask">
                <span className="hero-line-inner" data-hero-line data-hero-reveal>
                  Digital products
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner hero-line-muted" data-hero-line data-hero-reveal>
                  engineered to move
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner" data-hero-line data-hero-reveal>
                  businesses <em className="hero-accent">forward.</em>
                </span>
              </span>
            </h1>

            <p className="hero-description" data-hero-copy data-hero-reveal>
              We design and build modern websites, web applications, AI-powered
              solutions, and workflow automation built around real business goals.
            </p>

            <div className="hero-actions" data-hero-actions data-hero-reveal>
              <a href="#projects" className="btn-primary">
                <span>View Selected Work</span>
                <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <a href="#contact" className="btn-secondary">
                <span>Start a Project</span>
              </a>
            </div>
          </div>

          <aside className="hero-panel" data-hero-panel data-hero-reveal aria-label="Core capabilities">
            <div className="hero-panel-header">
              <span className="hero-panel-eyebrow">CORE CAPABILITIES</span>
              <span className="hero-panel-badge">Design &times; Code &times; AI</span>
            </div>

            <div className="hero-panel-statement">
              <p>
                From idea to <span>impact.</span>
              </p>
              <small>
                Focused engineering, thoughtful interfaces, and practical automation.
              </small>
            </div>

            <div className="hero-capabilities">
              {capabilities.map(({ index, title, description, Icon }) => (
                <a
                  href="#services"
                  className="hero-capability-row"
                  key={index}
                  data-hero-cap
                  data-hero-reveal
                >
                  <span className="hero-capability-index">{index}</span>
                  <span className="hero-capability-icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <span className="hero-capability-copy">
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    className="hero-capability-arrow"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="hero-panel-footer">
              <span className="hero-panel-rule" aria-hidden="true" />
              <span className="hero-panel-status">Built with purpose</span>
            </div>
          </aside>
        </div>

        <div className="hero-bottom-bar" data-hero-footer data-hero-reveal>
          <span className="hero-discipline">Web Engineering &bull; AI Systems &bull; Automation</span>
          <a href="#services" className="hero-scroll-cue">
            <span>Explore</span>
            <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
