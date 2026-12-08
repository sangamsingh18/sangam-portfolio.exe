import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { profile, socials } from "../data/portfolio";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyState, setCopyState] = useState("idle");
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyState("copied");
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        setCopyState("idle");
      }, 2200);
    } catch {
      setCopyState("error");
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 2600);
    }
  };

  return (
    <section
      id="contact"
      data-section
      data-chapter="09"
      className="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-atmosphere" aria-hidden="true">
        <span className="contact-glow" />
        <span className="contact-ring contact-ring--one" />
        <span className="contact-ring contact-ring--two" />
        <span className="contact-grid" />
      </div>

      <div className="container contact-inner">
        <div className="contact-top">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Chapter 09 / Let&apos;s Connect
          </p>
          <p className="contact-status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        <div className="contact-heading">
          <Reveal>
            <h2 id="contact-title" className="contact-title">
              Have an idea?
              <br />
              <em>Let&apos;s build it.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="contact-heading-aside">
            <p>
              A product, a role, a question worth digging into — I&apos;m always
              interested in the conversation. The fastest way to reach me is
              email.
            </p>
          </Reveal>
        </div>

        <div className="contact-main">
          <Reveal className="contact-email-block" amount={0.3}>
            <span className="micro-label">Write to me</span>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              <span>{profile.email}</span>
              <Mail size={22} strokeWidth={1.4} aria-hidden="true" />
            </a>

            <div className="contact-actions">
              <MagneticButton href={`mailto:${profile.email}`} variant="solid">
                Start a conversation
              </MagneticButton>
              <button
                type="button"
                className={`copy-email ${copied ? "is-copied" : ""}`.trim()}
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.6} aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
            <p className="copy-status" aria-live="polite">
              {copyState === "error" ? "Copy failed — use the email link above." : ""}
            </p>
          </Reveal>

          <div className="contact-channels">
            <div className="contact-channels-head">
              <span className="micro-label">Elsewhere</span>
              <span>04 channels</span>
            </div>

            {socials.map((social, index) => (
              <Reveal key={social.label} delay={index * 0.035} amount={0.5}>
                <a
                  className="contact-channel"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-channel-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="contact-channel-label">{social.label}</span>
                  <span className="contact-channel-handle">{social.handle}</span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.16} amount={0.5}>
              <a
                className="contact-resume"
                href={profile.resume}
                download
              >
                <span className="contact-resume-icon">
                  <Download size={15} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <strong>Download the résumé</strong>
                  <span>PDF · Updated for 2026</span>
                </span>
                <span aria-hidden="true">↓</span>
              </a>
            </Reveal>
          </div>
        </div>

        <div className="contact-meta">
          <p>
            <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
            Vadodara, Gujarat, India
          </p>
          <p>Open to software &amp; AI roles</p>
          <p>Portfolio / 2026</p>
        </div>
      </div>
    </section>
  );
}
