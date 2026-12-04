import { Link } from "react-router-dom";
import { Asterisk } from "lucide-react";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta(
    "Page not found — Abhinav",
    "This page could not be found. Explore Abhinav’s selected engineering projects.",
  );
  return (
    <section className="not-found shell">
      <span className="eyebrow">Error / 404</span>
      <Asterisk size={70} strokeWidth={1} />
      <h1>A little off track.</h1>
      <p>This page doesn’t exist. There’s plenty to explore back home.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </section>
  );
}
