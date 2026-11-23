"use client";

import type { MouseEvent } from "react";

type ContactEmailLinkProps = {
  email: string;
};

export default function ContactEmailLink({ email }: ContactEmailLinkProps) {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  function openGmail(event: MouseEvent<HTMLAnchorElement>) {
    const composeWindow = window.open(gmailUrl, "_blank");

    if (!composeWindow) {
      return;
    }

    composeWindow.opener = null;
    event.preventDefault();
  }

  return (
    <a
      className="contact-row contact-email-row"
      href={`mailto:${email}`}
      onClick={openGmail}
      rel="noopener noreferrer"
      target="_blank"
      aria-label="Email"
      title="Email"
    >
      <span className="contact-label">
        <span className="contact-icon" aria-hidden="true">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4.5 7 7.5 6 7.5-6" />
          </svg>
        </span>
        <span>Email</span>
      </span>
      <span className="contact-email-value">{email}</span>
    </a>
  );
}
