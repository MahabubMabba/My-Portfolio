import { contact, socialLinks } from "@/data/portfolio";
import ContactEmailLink from "./ContactEmailLink";
import SectionHeading from "./SectionHeading";

export default function ContactSection() {
  return (
    <section className="content-section contact-section" id="contact">
      <SectionHeading title="LET’S BUILD SOMETHING." />
      <div className="contact-grid">
        <div className="contact-prompt" data-reveal>
          <p className="contact-message">
            Have an idea?
            <br />
            Let&apos;s make it real.
          </p>
          <a
            className="pill-button contact-cta"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            SEND AN EMAIL
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-details" id="social-links" data-reveal>
          <ContactEmailLink email={contact.email} />
          {socialLinks.map((link) => (
            <a
              className="contact-row"
              href={link.href}
              key={link.id}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={link.label}
              title={link.label}
            >
              <span className="contact-label">
                <span className="contact-icon" aria-hidden="true">
                  {link.id === "github" ? (
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.3-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.4 4.6-4.7 4.9.4.3.7 1 .7 1.9v3c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
                    </svg>
                  ) : link.id === "facebook" ? (
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M14.5 7.5h-1.6c-.8 0-1.4.6-1.4 1.4V12H9v3h2.5v6" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" />
                    </svg>
                  )}
                </span>
                <span>{link.label}</span>
              </span>
              <span className="contact-value">{link.username}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
