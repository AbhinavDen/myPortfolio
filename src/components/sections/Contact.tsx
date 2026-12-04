import { config } from "../../data/config";
import { Asterisk, Check, Copy, Download, Mail } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons";
import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/profile";
import SectionLabel from "../ui/SectionLabel";
import ExternalLink from "../ui/ExternalLink";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  const copyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setStatus("idle"), 3500);
  };
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <SectionLabel number="05" light>
          Say hello
        </SectionLabel>
        <div className="contact-top">
          <h2 id="contact-title">
            {config.contact.heading}
            <br />
            <span>{config.contact.headingAccent}</span>
          </h2>
          <Asterisk size={130} strokeWidth={1} aria-hidden="true" />
        </div>
        <div className="contact-bottom">
          <div>
            <p className="preserve-lines">{config.contact.intro}</p>
            {profile.email && (
              <div className="email-row">
                <a href={`mailto:${profile.email}`} className="contact-email">
                  {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="copy-button"
                  aria-label={
                    status === "copied" ? "Email copied" : "Copy email address"
                  }
                >
                  {status === "copied" ? (
                    <Check size={19} />
                  ) : (
                    <Copy size={19} />
                  )}
                </button>
                <span className="copy-status" role="status">
                  {status === "copied"
                    ? "Copied!"
                    : status === "error"
                      ? "Please copy the address manually."
                      : ""}
                </span>
              </div>
            )}
          </div>
          <div className="contact-links">
            {profile.email && (
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} /> Email me
              </a>
            )}
            {profile.github && (
              <ExternalLink href={profile.github}>
                <Github size={18} /> GitHub
              </ExternalLink>
            )}
            {profile.linkedin && (
              <ExternalLink href={profile.linkedin}>
                <Linkedin size={18} /> LinkedIn
              </ExternalLink>
            )}
            {profile.cvUrl && (
              <a href={profile.cvUrl} download="Abhinav-Srinivasan-CV.pdf">
                <Download size={18} /> Download CV
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
