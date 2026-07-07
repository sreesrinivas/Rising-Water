import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-2xl text-foreground">Rising Waters</p>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              A machine learning approach to flood prediction, built on historical
              rainfall and meteorological data to support early warning and
              disaster response.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/methodology" className="hover:text-accent">Methodology</Link></li>
              <li><Link to="/models" className="hover:text-accent">Models</Link></li>
              <li><Link to="/results" className="hover:text-accent">Results</Link></li>
              <li><Link to="/about" className="hover:text-accent">About</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Stack
            </p>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>Python · scikit-learn</li>
              <li>XGBoost · Pandas</li>
              <li>Flask · Joblib</li>
              <li>IBM Cloud</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Rising Waters research project.</p>
          <p className="font-mono">v1.0 · Educational use</p>
        </div>
      </div>
    </footer>
  );
}
