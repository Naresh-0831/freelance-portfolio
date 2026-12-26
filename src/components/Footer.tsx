import { ArrowUp, ArrowUpRight } from "lucide-react";
import logo from "../assets/mn-logo.png";
import "../styles/footer.css";

const navLinks = [
  { label: "About", hash: "#about" },
  { label: "Services", hash: "#services" },
  { label: "Projects", hash: "#projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", hash: "#contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/m-naresh",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/grow.withmn?dlrf=MTd6ZW11azExN3A3OQ==",
  },
  {
    label: "GitHub",
    href: "https://github.com/Naresh-0831",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const isSubPage = pathname === "/pricing" || pathname === "/request-a-quote";
  const resolveHref = (link: { hash?: string; href?: string }) =>
    link.href ? link.href : isSubPage ? `/${link.hash}` : link.hash ?? "#home";
  const homeHref = isSubPage ? "/" : "#home";

  return (
    <footer className="footer" id="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <a
              href={homeHref}
              className="footer-brand-link"
              aria-label="MN Digital Solutions home"
            >
              <img
                src={logo}
                alt="MN Digital Solutions logo"
                className="footer-logo"
              />
              <span className="footer-wordmark">
                <span>Digital Solutions</span>
              </span>
            </a>

            <p className="footer-tagline">
              Modern websites, AI solutions, and workflow automation engineered
              around real business goals.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="footer-col">
            <h3 className="footer-col-heading">Navigation</h3>
            <nav className="footer-nav" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={resolveHref(link)}
                  className="footer-link"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Column */}
          <div className="footer-col">
            <h3 className="footer-col-heading">Connect</h3>
            <div className="footer-nav">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-link--external"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Legal Column */}
          <div className="footer-col">
            <h3 className="footer-col-heading">Legal</h3>
            <div className="footer-nav">
              <a href="/terms-and-conditions" className="footer-link">
                Terms &amp; Conditions
              </a>
              <a href="/privacy-policy" className="footer-link">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} MN Digital Solutions. All rights reserved.
          </p>

          <a href="#home" className="footer-back-top">
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
