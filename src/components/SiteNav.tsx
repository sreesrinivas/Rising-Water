import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Predict" },
  { to: "/overview", label: "Overview" },
  { to: "/methodology", label: "Methodology" },
  { to: "/models", label: "Models" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "About" },
] as const;

export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 backdrop-blur-xl bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="group flex items-center gap-2.5">
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_16px_oklch(0.72_0.15_195/0.8)]"
          />
          <span className="font-serif text-lg tracking-tight text-foreground">
            Rising Waters
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground sm:inline">
            / ML Flood Prediction
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition hover:text-foreground"
              activeProps={{
                className:
                  "rounded-full px-4 py-1.5 text-sm text-foreground bg-secondary/60",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
            XGBoost · 96.55%
          </span>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-muted-foreground hover:bg-secondary/40 hover:text-foreground md:hidden transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden px-6 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setIsOpen(false)}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:text-foreground hover:bg-secondary/20"
              activeProps={{
                className:
                  "rounded-lg px-4 py-2.5 text-sm font-medium text-foreground bg-secondary/50",
              }}
            >
              {l.label}
            </Link>
          ))}
          <div className="border-t border-border/40 mt-2 pt-4 px-4">
            <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground inline-block">
              XGBoost · 96.55%
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
