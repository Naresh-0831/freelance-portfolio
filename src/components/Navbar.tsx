import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "../styles/navbar.css";

const navItems = [
  { label: "About", hash: "#about" },
  { label: "Services", hash: "#services" },
  { label: "Projects", hash: "#projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", hash: "#contact" },
];

function Navbar() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const isPricingPage = pathname === "/pricing";
  const isSubPage = pathname === "/pricing" || pathname === "/request-a-quote";
  const resolveHref = (item: { hash?: string; href?: string }) =>
    item.href ? item.href : isSubPage ? `/${item.hash}` : item.hash ?? "#home";
  const homeHref = isSubPage ? "/" : "#home";
  const contactHref = isSubPage ? "/#contact" : "#contact";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  /* Scroll-based shrink state */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* GSAP entrance animation */
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { motionOk } = context.conditions as { motionOk: boolean };

        if (!motionOk) {
          gsap.set(pill, { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from(pill, {
          y: -22,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform",
        });
      },
      headerRef
    );

    return () => mm.revert();
  }, []);

  /* Mobile menu: Escape key, body scroll lock, and GSAP transition */
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const drawer = drawerRef.current;
    const mm = gsap.matchMedia();

    if (drawer) {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          drawer,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, ease: "expo.out" }
        );

        gsap.from(drawer.querySelectorAll("[data-mobile-item]"), {
          y: 12,
          opacity: 0,
          duration: 0.34,
          stagger: 0.05,
          ease: "expo.out",
          delay: 0.04,
        });
      });
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      mm.revert();
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}
        ref={headerRef}
      >
        <div className="navbar-pill" ref={pillRef}>
          {/* Brand */}
          <a
            href={homeHref}
            className="navbar-brand"
            aria-label="MN Digital Solutions home"
            onClick={closeMobileMenu}
          >
           
            <span className="navbar-brand-text">
              MN <span>Digital Solutions</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="navbar-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              const target = resolveHref(item);
              const isActive = item.href === "/pricing" && isPricingPage;
              return (
                <a
                  key={item.label}
                  href={target}
                  className={`navbar-link ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="navbar-actions">
            <a href={contactHref} className="navbar-cta">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              className="navbar-toggle"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? (
                <X size={20} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={closeMobileMenu}
          aria-hidden="false"
        >
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            className="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <nav className="mobile-menu-links" aria-label="Mobile links">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={resolveHref(item)}
                  className="mobile-menu-link"
                  data-mobile-item
                  onClick={closeMobileMenu}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ))}
            </nav>

            <a
              href={contactHref}
              className="btn-primary mobile-menu-cta"
              data-mobile-item
              onClick={closeMobileMenu}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
