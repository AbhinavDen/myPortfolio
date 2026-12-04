import { useEffect } from "react";

export default function RouteEffects({ pathname, hash }: { pathname: string; hash: string }) {
  useEffect(() => {
    // This mounts inside the route transition, after the destination content is ready.
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, [pathname, hash]);
  return null;
}
