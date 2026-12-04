import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navigation } from "../../data/profile";

export function Monogram() {
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <path
        d="M4 39 18 9h8l14 30h-9l-3-7H15l-3 7ZM18 25h7l-3.5-9ZM39 9h10c14 0 15 14 7 17 9 5 5 13-7 13h-9v-7h9c6 0 6-7 0-7h-5v-6h5c4 0 4-4 0-4H39Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [location]);
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <header className="site-header shell">
      <Link to="/#home" className="brand" aria-label="Abhinav — Home">
        <Monogram />
        <span className="brand-dot">.</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={
              location.hash === item.href.slice(1) ||
              (!location.hash &&
                item.label === "Home" &&
                location.pathname === "/")
                ? "active"
                : ""
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link to="/#contact" className="header-contact">
        Let’s talk<span aria-hidden="true">+</span>
      </Link>
      <button
        ref={menuButton}
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
