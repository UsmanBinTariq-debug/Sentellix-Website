import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import darkLogo from "@/assets/logo-dark.png";
import lightLogo from "@/assets/logo-light.png";
import site from "@/data/site.json";

const pages = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Work" },
  { to: "/blog", label: "Journal" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function BookCallButton({
  className = "",
}: {
  className?: string;
  size?: string;
  variant?: string;
}) {
  return (
    <a
      className={`studio-button ${className}`}
      href="https://calendly.com/tariqusman664/sentellix-discovery-call"
      target="_blank"
      rel="noopener noreferrer"
    >
      Book a call <ArrowUpRight size={16} />
    </a>
  );
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="wordmark" aria-label="Sentellix home">
      <img src={light ? lightLogo : darkLogo} alt="Sentellix" />
    </Link>
  );
}

export function Header() {
  return (
    <header className="studio-header">
      <div className="frame nav-row">
        <Wordmark />
        <nav aria-label="Main navigation">
          {pages.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              activeProps={{ "aria-current": "page" }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <BookCallButton />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="studio-footer">
      <div className="frame footer-row">
        <Wordmark light />
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <small>© {new Date().getFullYear()} Sentellix</small>
      </div>
    </footer>
  );
}
