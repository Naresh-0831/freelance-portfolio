import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import "../styles/contact.css";

gsap.registerPlugin(ScrollTrigger);

interface FormValues {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  from_name: "",
  from_email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.from_name.trim()) {
    errors.from_name = "Please enter your name.";
  }

  if (!values.from_email.trim()) {
    errors.from_email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.from_email.trim())) {
    errors.from_email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject for your inquiry.";
  }

  if (!values.message.trim()) {
    errors.message = "Please share a few details about your project.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

function Contact() {
  const email = "naresh.digitalservices@gmail.com";
  const whatsapp = "918610681031";
  const emailSubject = encodeURIComponent("Project Inquiry");

  const sectionRef = useRef<HTMLElement>(null);
  const submittingRef = useRef(false);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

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
          gsap.set("[data-contact-reveal]", { clearProps: "all", opacity: 1 });
          return;
        }

        gsap.from("[data-contact-item]", {
          y: 26,
          opacity: 0,
          duration: 0.82,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof FormValues;

    setValues((prev) => ({ ...prev, [field]: value }));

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

    // Prevent duplicate submissions while a request is in flight
    if (submittingRef.current || status === "submitting") return;

    const validationErrors = validateForm(values);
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

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.from_name.trim(),
          from_email: values.from_email.trim(),
          subject: values.subject.trim(),
          service: values.subject.trim(),
          message: values.message.trim(),
        },
        publicKey
      );

      setStatus("success");
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setSubmitError(
        "Your message couldn't be sent right now. Please try again or reach out directly via Gmail or WhatsApp."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-panel">
          {/* Left Editorial Column */}
          <div className="contact-info">
            <div className="eyebrow" data-contact-item data-contact-reveal>
              <span className="eyebrow-dot" />
              <span>Start a Conversation</span>
            </div>

            <h2
              className="contact-title"
              data-contact-item
              data-contact-reveal
            >
              Let&apos;s build something{" "}
              <span>meaningful together.</span>
            </h2>

            <p
              className="contact-description"
              data-contact-item
              data-contact-reveal
            >
              Have an idea, a business challenge, or a project you want to bring
              to life? Share the details below or reach out directly—let&apos;s
              explore how MN Digital Solutions can help.
            </p>

            <div
              className="contact-channels"
              data-contact-item
              data-contact-reveal
            >
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  email
                )}&su=${emailSubject}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.8} />
                </span>
                <span className="contact-channel-copy">
                  <small>Direct Email</small>
                  <strong>{email}</strong>
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="contact-channel-arrow"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  "Hello Naresh, I came across your portfolio and I'm interested in discussing a project with you. I have an idea I'd like to share and would love to know how we can work together. Please let me know when you're available to discuss the details. Thank you!"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <MessageCircle size={18} strokeWidth={1.8} />
                </span>
                <span className="contact-channel-copy">
                  <small>WhatsApp</small>
                  <strong>Start a quick chat</strong>
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="contact-channel-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Contact Form */}
          <div
            className="contact-form-wrap"
            data-contact-item
            data-contact-reveal
          >
            {status === "success" ? (
              <div
                className="contact-feedback contact-feedback--success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={28} strokeWidth={1.8} aria-hidden="true" />
                <h3>Message sent successfully</h3>
                <p>
                  Thank you for reaching out. Your inquiry has been received and
                  we&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="from_name"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      value={values.from_name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-required="true"
                      aria-invalid={Boolean(errors.from_name)}
                      aria-describedby={
                        errors.from_name ? "contact-name-error" : undefined
                      }
                    />
                    {errors.from_name && (
                      <span
                        id="contact-name-error"
                        className="contact-field-error"
                        role="alert"
                      >
                        {errors.from_name}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="from_email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={values.from_email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-required="true"
                      aria-invalid={Boolean(errors.from_email)}
                      aria-describedby={
                        errors.from_email ? "contact-email-error" : undefined
                      }
                    />
                    {errors.from_email && (
                      <span
                        id="contact-email-error"
                        className="contact-field-error"
                        role="alert"
                      >
                        {errors.from_email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Website, AI solution, or workflow automation"
                    value={values.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-required="true"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                  />
                  {errors.subject && (
                    <span
                      id="contact-subject-error"
                      className="contact-field-error"
                      role="alert"
                    >
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project, goals, and timeline..."
                    value={values.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                  />
                  {errors.message && (
                    <span
                      id="contact-message-error"
                      className="contact-field-error"
                      role="alert"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                {status === "error" && submitError && (
                  <div
                    className="contact-feedback contact-feedback--error"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary contact-submit-btn"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        size={17}
                        strokeWidth={2.2}
                        className="contact-spinner"
                        aria-hidden="true"
                      />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} strokeWidth={2.1} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="contact-privacy-note">
                  Your details are only used to respond to your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
