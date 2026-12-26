import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import "../styles/projects.css";

import smartBudgetImage from "../assets/01.jpeg";
import projectTwoImage from "../assets/02.jpeg";
import projectThreeImage from "../assets/03.jpeg";

import civicIssueImage1 from "../assets/p21.jpeg";
import civicIssueImage2 from "../assets/p22.jpeg";
import civicIssueImage3 from "../assets/p23.jpeg";

import aiAssistantImage1 from "../assets/p31.jpeg";
import aiAssistantImage2 from "../assets/p32.jpeg";

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  number: string;
  category: string;
  status: string;
  title: string;
  description: string;
  tags: string[];
  images: string[];
}

const projects: ProjectItem[] = [
  {
    number: "01",
    category: "Web Development",
    status: "Completed",
    title: "The Shortcut Media",
    description:
      "A completed digital media web platform developed with a focus on clear brand presentation, responsive layouts, and streamlined navigation across devices.",
    tags: ["Web Development", "Responsive UI", "Frontend Architecture"],
    images: [],
  },
  {
    number: "02",
    category: "Web Application",
    status: "Selected Work",
    title: "Smart Budget Tracker",
    description:
      "A personal finance application for tracking expenses, managing budgets, monitoring savings, and reviewing financial insights through a clean dashboard.",
    tags: ["React", "Express.js", "MongoDB"],
    images: [smartBudgetImage, projectTwoImage, projectThreeImage],
  },
  {
    number: "03",
    category: "AI Solution",
    status: "Selected Work",
    title: "AI-Powered Civic Issue Reporting System",
    description:
      "An AI-enabled platform for reporting civic issues, classifying submitted images, and supporting structured issue tracking and management.",
    tags: ["Python", "FastAPI", "CNN", "MongoDB"],
    images: [civicIssueImage1, civicIssueImage2, civicIssueImage3],
  },
  {
    number: "04",
    category: "AI Automation",
    status: "Selected Work",
    title: "Personal AI Assistant Agent",
    description:
      "An AI assistant system bringing conversational support, connected tools, and workflow automation together inside a single streamlined interface.",
    tags: ["n8n", "LLM", "APIs", "Automation"],
    images: [aiAssistantImage1, aiAssistantImage2],
  },
];

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const mediaImgRef = useRef<HTMLImageElement>(null);
  const hasInteractedRef = useRef(false);

  const activeProject = projects[activeIndex];
  const slideCount = activeProject.images.length;

  /* Scroll-triggered section entrance */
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
          gsap.set("[data-projects-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-projects-heading]", {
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

        gsap.from("[data-projects-stage]", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".projects-stage",
            start: "top 84%",
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  /* Smooth transition when switching projects */
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const card = cardRef.current;
    if (!card) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const targets = card.querySelectorAll("[data-project-swap]");
    gsap.killTweensOf(targets);
    gsap.fromTo(
      targets,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "expo.out" }
    );
  }, [activeIndex]);

  /* Smooth crossfade when switching screenshots */
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const img = mediaImgRef.current;
    if (!img) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.killTweensOf(img);
    gsap.fromTo(
      img,
      { scale: 1.02, opacity: 0.35 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" }
    );
  }, [activeSlide]);

  const selectProject = (index: number) => {
    hasInteractedRef.current = true;
    const wrapped = (index + projects.length) % projects.length;
    setActiveIndex(wrapped);
    setActiveSlide(0);
  };

  const selectSlide = (index: number) => {
    if (slideCount === 0) return;
    hasInteractedRef.current = true;
    setActiveSlide((index + slideCount) % slideCount);
  };

  return (
    <section className="projects" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects-header-row">
          <div className="projects-header">
            <div
              className="eyebrow"
              data-projects-heading
              data-projects-reveal
            >
              <span className="eyebrow-dot" />
              <span>Selected Work</span>
            </div>

            <h2
              className="projects-title"
              data-projects-heading
              data-projects-reveal
            >
              Work that turns{" "}
              <span>ideas into products.</span>
            </h2>

            <p
              className="projects-lead"
              data-projects-heading
              data-projects-reveal
            >
              A selection of completed websites, digital products, and
              AI-powered systems built around real business requirements.
            </p>
          </div>

          {/* Desktop / Tablet Project Switcher Controls */}
          <div
            className="projects-nav-controls"
            data-projects-heading
            data-projects-reveal
          >
            <span className="projects-counter" aria-live="polite">
              <strong>{activeProject.number}</strong>
              <span>/ 0{projects.length}</span>
            </span>

            <div className="projects-arrow-group">
              <button
                type="button"
                className="projects-arrow-btn"
                onClick={() => selectProject(activeIndex - 1)}
                aria-label="Previous project"
              >
                <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="projects-arrow-btn"
                onClick={() => selectProject(activeIndex + 1)}
                aria-label="Next project"
              >
                <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Project Indicator Tabs */}
        <div
          className="projects-tabs"
          role="tablist"
          aria-label="Project showcase selector"
          data-projects-stage
          data-projects-reveal
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              selectProject(activeIndex + 1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              selectProject(activeIndex - 1);
            }
          }}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`projects-tab ${isActive ? "is-active" : ""}`}
                onClick={() => selectProject(index)}
              >
                <span className="projects-tab-num">{project.number}</span>
                <span className="projects-tab-title">{project.title}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Showcase Card */}
        <article
          className="projects-stage"
          ref={cardRef}
          data-projects-stage
          data-projects-reveal
        >
          <div className="project-preview" data-project-swap>
            {slideCount > 0 ? (
              <>
                <div className="project-preview-frame">
                  <img
                    ref={mediaImgRef}
                    src={activeProject.images[activeSlide]}
                    alt={`${activeProject.title} screenshot ${activeSlide + 1}`}
                    className="project-preview-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {slideCount > 1 && (
                  <div className="project-media-controls">
                    <button
                      type="button"
                      className="project-media-btn"
                      onClick={() => selectSlide(activeSlide - 1)}
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                    </button>

                    <div className="project-dots" role="group" aria-label="Screenshot indicators">
                      {activeProject.images.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          className={`project-dot ${index === activeSlide ? "is-active" : ""}`}
                          aria-label={`View screenshot ${index + 1}`}
                          aria-pressed={index === activeSlide}
                          onClick={() => selectSlide(index)}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className="project-media-btn"
                      onClick={() => selectSlide(activeSlide + 1)}
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="project-editorial-plate">
                <div className="project-plate-grid" aria-hidden="true" />
                <span className="project-plate-label">
                  {activeProject.status} &bull; {activeProject.category}
                </span>
                <p className="project-plate-title">{activeProject.title}</p>
                <span className="project-plate-rule" aria-hidden="true" />
                <span className="project-plate-foot">MN Digital Solutions</span>
              </div>
            )}
          </div>

          <div className="project-details">
            <div className="project-meta-line" data-project-swap>
              <span className="project-index">{activeProject.number}</span>
              <span className="project-category">{activeProject.category}</span>
              <span className="project-status-pill">{activeProject.status}</span>
            </div>

            <h3 className="project-title" data-project-swap>
              {activeProject.title}
            </h3>

            <p className="project-description" data-project-swap>
              {activeProject.description}
            </p>

            <div className="project-tags" data-project-swap>
              {activeProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-actions-row" data-project-swap>
              <a href="#contact" className="project-inquire-link">
                <span>Discuss a similar project</span>
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
