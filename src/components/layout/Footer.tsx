import { config } from "../../data/config";
import { Link } from "react-router-dom";
import { Monogram } from "./Header";

export default function Footer() {
  return (
    <footer className="site-footer shell">
      <Link to="/#home" className="brand" aria-label="Abhinav — Home">
        <Monogram />
        <span className="brand-dot">.</span>
      </Link>
      <p>
        © {new Date().getFullYear()} {config.profile.name}.{" "}
        {config.site.footer}
      </p>
      <a href="#top" className="text-link">
        Back to top <span aria-hidden="true">⌃</span>
      </a>
    </footer>
  );
}
