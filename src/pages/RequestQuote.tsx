import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import "../styles/request-quote.css";

const SERVICE_OPTIONS = [
  "Landing Page",
  "Portfolio Website",
  "Personal Website",
  "Business Website",
  "Industry Website",
  "Restaurant / Hotel Website",
  "Healthcare Website",
  "Educational Website",
  "Real Estate Website",
  "Corporate Website",
  "AI Solutions",
  "Workflow Automation",
  "Custom Software",
  "Website Redesign",
  "Other",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–2 weeks",
  "Within 1 month",
  "1–2 months",
  "Flexible",
];

const BUDGET_OPTIONS = [
  "Under ₹10,000 / Under $150",
  "₹10,000–₹20,000 / $150–$350",
  "₹20,000–₹35,000 / $350–$600",
  "₹35,000+ / $600+",
  "Not decided yet",
];

interface QuoteFormValues {
  fullName: string;
  email: string;
  organization: string;
  service: string;
  projectDescription: string;
  features: string;
  timeline: string;
  budget: string;
  referenceUrl: string;
}

type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getServiceFromUrl(): string {
  if (typeof window === "undefined") return "";
  const raw = new URLSearchParams(window.location.search).get("service")?.trim();
  if (!raw) return "";

  const matched = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === raw.toLowerCase()
  );
  return matched ?? raw;
}

function isValidOptionalUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.service.trim()) {
    errors.service = "Please select the service or package you need.";
  }

  if (!values.projectDescription.trim()) {
    errors.projectDescription = "Please describe your project goals and scope.";
  } else if (values.projectDescription.trim().length < 15) {
    errors.projectDescription =
      "Please share at least 15 characters about your project.";
  }

  if (values.referenceUrl.trim() && !isValidOptionalUrl(values.referenceUrl)) {
    errors.referenceUrl =
      "Please enter a valid URL starting with http:// or https://.";
  }

  return errors;
}

function RequestQuote() {
  const initialService = useMemo(() => getServiceFromUrl(), []);

  const [values, setValues] = useState<QuoteFormValues>({
    fullName: "",
    email: "",
    organization: "",
    service: initialService,
    projectDescription: "",
    features: "",
    timeline: "",
    budget: "",
    referenceUrl: "",
  });

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");
  const [submittedService, setSubmittedService] = useState("");

  const pageRef = useRef<HTMLElement>(null);
  const submittingRef = useRef(false);

  const serviceOptions = useMemo(() => {
    if (
      values.service &&
      !SERVICE_OPTIONS.some(
        (opt) => opt.toLowerCase() === values.service.toLowerCase()
      )
    ) {
      return [values.service, ...SERVICE_OPTIONS];
    }
    return SERVICE_OPTIONS;
  }, [values.service]);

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
          gsap.set("[data-quote-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-quote-reveal]", {
          y: 20,
          opacity: 0,
          duration: 0.72,
          ease: "expo.out",
          stagger: 0.06,
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, []);

  const syncServiceToUrl = (serviceName: string) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (serviceName.trim()) {
      url.searchParams.set("service", serviceName.trim());
    } else {
      url.searchParams.delete("service");
    }
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    const field = name as keyof QuoteFormValues;

    setValues((prev) => ({ ...prev, [field]: value }));

    if (field === "service") {
      syncServiceToUrl(value);
    }

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    if (status === "error") {
      setStatus("idle");
      setSubmitError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current || status === "submitting") return;

    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setSubmitError("");

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email service is not configured.");
      }

      const messageSections = [
        `Quote Request — ${values.service.trim()}`,
        values.organization.trim()
          ? `Business / Organization: ${values.organization.trim()}`
          : null,
        `Expected Timeline: ${values.timeline || "Not specified"}`,
        `Budget Range: ${values.budget || "Not specified"}`,
        values.referenceUrl.trim()
          ? `Existing Website / Reference URL: ${values.referenceUrl.trim()}`
          : null,
        "",
        "Project Description:",
        values.projectDescription.trim(),
        values.features.trim()
          ? `\nFeatures / Requirements:\n${values.features.trim()}`
          : null,
      ].filter((line): line is string => line !== null);

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.fullName.trim(),
          from_email: values.email.trim(),
          subject: `Quote Request: ${values.service.trim()}`,
          service: values.service.trim(),
          budget: values.budget || "Not specified",
          timeline: values.timeline || "Not specified",
          message: messageSections.join("\n"),
        },
        publicKey
      );

      setSubmittedService(values.service.trim());
      setStatus("success");
      setValues({
        fullName: "",
        email: "",
        organization: "",
        service: values.service,
        projectDescription: "",
        features: "",
        timeline: "",
        budget: "",
        referenceUrl: "",
      });
      setErrors({});
    } catch {
      setStatus("error");
      setSubmitError(
        "Your quote request could not be sent right now. Please try again in a moment, or reach out through the Contact section."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <main className="quote-page" ref={pageRef}>
      <section className="quote-section">
        <div className="container">
          <a href="/pricing" className="quote-back-link" data-quote-reveal>
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>Back to Pricing</span>
          </a>

          <div className="quote-layout">
            {/* Editorial Intro Column */}
            <div className="quote-intro">
              <div className="eyebrow" data-quote-reveal>
                <span className="eyebrow-dot" />
                <span>Request a Quote</span>
              </div>

              <h1 className="quote-title" data-quote-reveal>
                Tell us about <span>your project.</span>
              </h1>

              <p className="quote-lead" data-quote-reveal>
                Share your goals, timeline, and requirements below. We&apos;ll
                review your details and follow up with one clear, consolidated
                quotation.
              </p>

              <div className="quote-note-card" data-quote-reveal>
                <h2>General enquiry?</h2>
                <p>
                  If you&apos;re not ready to scope a specific package yet, feel
                  free to send a quick note via the main Contact section.
                </p>
                <a href="/#contact" className="quote-note-link">
                  <span>Go to Contact</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div className="quote-card" data-quote-reveal>
              {status === "success" ? (
                <div
                  className="quote-success"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2
                    size={34}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h2>Thank you for your quote request</h2>
                  <p>
                    We&apos;ve received your details
                    {submittedService ? (
                      <>
                        {" "}
                        for <strong>{submittedService}</strong>
                      </>
                    ) : null}
                    . We&apos;ll review your requirements and get back to you
                    shortly.
                  </p>
                  <div className="quote-success-actions">
                    <a href="/pricing" className="btn-primary">
                      <span>Return to Pricing</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.1}
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setStatus("idle")}
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Selected Package Banner */}
                  <div className="quote-selected-banner" aria-live="polite">
                    <span className="quote-selected-label">
                      Selected service
                    </span>
                    <strong className="quote-selected-value">
                      {values.service || "Not selected yet"}
                    </strong>
                  </div>

                  <form
                    className="quote-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="quote-form-row">
                      <div className="quote-field">
                        <label htmlFor="quote-fullName">
                          Full name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="quote-fullName"
                          name="fullName"
                          type="text"
                          placeholder="Your full name"
                          autoComplete="name"
                          value={values.fullName}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          aria-required="true"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? "quote-fullName-error" : undefined
                          }
                        />
                        {errors.fullName && (
                          <span
                            id="quote-fullName-error"
                            className="quote-field-error"
                            role="alert"
                          >
                            {errors.fullName}
                          </span>
                        )}
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-email">
                          Email address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          autoComplete="email"
                          value={values.email}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          aria-required="true"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "quote-email-error" : undefined
                          }
                        />
                        {errors.email && (
                          <span
                            id="quote-email-error"
                            className="quote-field-error"
                            role="alert"
                          >
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="quote-form-row">
                      <div className="quote-field">
                        <label htmlFor="quote-organization">
                          Business or organization{" "}
                          <span className="quote-optional">(optional)</span>
                        </label>
                        <input
                          id="quote-organization"
                          name="organization"
                          type="text"
                          placeholder="Company or brand name"
                          autoComplete="organization"
                          value={values.organization}
                          onChange={handleChange}
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-service">
                          Service required <span aria-hidden="true">*</span>
                        </label>
                        <select
                          id="quote-service"
                          name="service"
                          value={values.service}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          aria-required="true"
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={
                            errors.service ? "quote-service-error" : undefined
                          }
                        >
                          <option value="">Select a service or package</option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <span
                            id="quote-service-error"
                            className="quote-field-error"
                            role="alert"
                          >
                            {errors.service}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="quote-field">
                      <label htmlFor="quote-projectDescription">
                        Project description <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="quote-projectDescription"
                        name="projectDescription"
                        rows={4}
                        placeholder="Describe what you're building, your goals, and who it's for..."
                        value={values.projectDescription}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        aria-required="true"
                        aria-invalid={Boolean(errors.projectDescription)}
                        aria-describedby={
                          errors.projectDescription
                            ? "quote-projectDescription-error"
                            : undefined
                        }
                      />
                      {errors.projectDescription && (
                        <span
                          id="quote-projectDescription-error"
                          className="quote-field-error"
                          role="alert"
                        >
                          {errors.projectDescription}
                        </span>
                      )}
                    </div>

                    <div className="quote-field">
                      <label htmlFor="quote-features">
                        Features or requirements{" "}
                        <span className="quote-optional">(optional)</span>
                      </label>
                      <textarea
                        id="quote-features"
                        name="features"
                        rows={3}
                        placeholder="Any specific pages, add-ons (CMS, booking, advanced forms), or integrations you need..."
                        value={values.features}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="quote-form-row">
                      <div className="quote-field">
                        <label htmlFor="quote-timeline">
                          Expected timeline
                        </label>
                        <select
                          id="quote-timeline"
                          name="timeline"
                          value={values.timeline}
                          onChange={handleChange}
                          disabled={isSubmitting}
                        >
                          <option value="">Select a timeline</option>
                          {TIMELINE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-budget">Budget range</label>
                        <select
                          id="quote-budget"
                          name="budget"
                          value={values.budget}
                          onChange={handleChange}
                          disabled={isSubmitting}
                        >
                          <option value="">Select a budget range</option>
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="quote-field">
                      <label htmlFor="quote-referenceUrl">
                        Existing website or reference URL{" "}
                        <span className="quote-optional">(optional)</span>
                      </label>
                      <input
                        id="quote-referenceUrl"
                        name="referenceUrl"
                        type="url"
                        placeholder="https://example.com"
                        value={values.referenceUrl}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.referenceUrl)}
                        aria-describedby={
                          errors.referenceUrl
                            ? "quote-referenceUrl-error"
                            : undefined
                        }
                      />
                      {errors.referenceUrl && (
                        <span
                          id="quote-referenceUrl-error"
                          className="quote-field-error"
                          role="alert"
                        >
                          {errors.referenceUrl}
                        </span>
                      )}
                    </div>

                    {status === "error" && submitError && (
                      <div
                        className="quote-error-banner"
                        role="alert"
                        aria-live="assertive"
                      >
                        <AlertCircle
                          size={18}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn-primary quote-submit-btn"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            size={17}
                            strokeWidth={2.2}
                            className="quote-spinner"
                            aria-hidden="true"
                          />
                          <span>Submitting request...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Quote Request</span>
                          <Send
                            size={15}
                            strokeWidth={2.1}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>

                    <p className="quote-privacy">
                      Your details will only be used to prepare and respond to
                      your quotation.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default RequestQuote;
