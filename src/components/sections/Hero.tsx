import { config } from "../../data/config";
import { Download, Asterisk, MapPin, ChevronDown } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../../data/profile";
import ExternalLink from "../ui/ExternalLink";

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="home" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.7 }}
        >
          <p className="eyebrow hero-location">
            <MapPin size={14} strokeWidth={1.5} /> Based in {profile.location}
            <span className="swedish-flag" aria-hidden="true" />
          </p>
          <h1 id="hero-title">
            {config.hero.greeting}
            <br />
            <span>{config.hero.name}</span>
          </h1>
          <h2 className="preserve-lines">{config.hero.headline}</h2>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span aria-hidden="true">+</span>
            </a>
            {profile.cvUrl && (
              <a
                className="button button-ghost"
                href={profile.cvUrl}
                download="Abhinav-Srinivasan-CV.pdf"
              >
                Download CV <Download size={16} />
              </a>
            )}
          </div>
          <div className="hero-socials">
            {profile.github && (
              <ExternalLink href={profile.github}>
                <Github size={17} /> GitHub
              </ExternalLink>
            )}
            {profile.linkedin && (
              <ExternalLink href={profile.linkedin}>
                <Linkedin size={17} /> LinkedIn
              </ExternalLink>
            )}
            <span className="social-rule" />
          </div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: reduced ? 0 : 0.2 }}
        >
          <span className="portrait-label eyebrow">
            {config.hero.portraitLabel}
          </span>
          <div className="portrait-frame">
            <img
              src={config.hero.portrait}
              alt={config.hero.portraitAlt}
              fetchPriority="high"
              width="1536"
              height="2048"
            />
            <div className="portrait-grid" aria-hidden="true" />
            <span className="portrait-corner corner-tl" />
            <span className="portrait-corner corner-br" />
          </div>
          <div className="portrait-sticker">
            <Asterisk size={28} strokeWidth={1.5} />
            <span className="preserve-lines">{config.hero.sticker}</span>
          </div>
          <div className="portrait-caption">
            <span>THE PERSON BEHIND THE CODE</span>
            <span>{profile.location.toUpperCase()}</span>
          </div>
          <Asterisk
            className="hero-asterisk"
            size={90}
            strokeWidth={1}
            aria-hidden="true"
          />
        </motion.div>
      </div>
      <div className="hero-bottom">
        <p>
          {config.hero.disciplines.map((item, index) => (
            <span className="discipline" key={item}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {item}
            </span>
          ))}
        </p>
        <a href="#work">
          Scroll to explore <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
}
