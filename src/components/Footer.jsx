import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { navigation, profile, socials } from "../data/portfolio";
import { scrollToTarget } from "../lib/scroll";

function useLocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    setTime(format());
    const interval = window.setInterval(() => setTime(format()), 30000);
    return () => window.clearInterval(interval);
  }, []);

  return time;
}

export default function Footer() {
  const time = useLocalTime();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-mark"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget("#home");
              }}
              aria-label="SS — Sangam Singh, back to top"
            >
              SS<span>.</span>
            </a>
            <p>
              Computer Science student, full stack developer, and AI/ML
              enthusiast. Building at the point where engineering meets
              intelligence.
            </p>
          </div>

          <div className="footer-nav-wrap">
            <p className="footer-label">Sections</p>
            <nav className="footer-nav" aria-label="Footer navigation">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(item.href);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-socials-wrap">
            <p className="footer-label">Elsewhere</p>
            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sangam Singh. All rights reserved.</p>
          <p className="footer-location">
            <span className="status-dot" aria-hidden="true" />
            Vadodara, IN {time ? `· ${time} IST` : ""}
          </p>
          <p className="footer-note">
            Designed and built by {profile.name.split(" ")[0]}. React, GSAP &
            Framer Motion.
          </p>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          {"SANGAM".split("").map((char, index) => (
            <span key={index} className="footer-watermark-char">
              {char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
