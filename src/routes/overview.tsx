import { createFileRoute, Link } from "@tanstack/react-router";
import heroFlood from "@/assets/hero-flood.jpg";

export const Route = createFileRoute("/overview")({
  component: Overview,
});

const stats = [
  { label: "Best model accuracy", value: "96.55%", note: "XGBoost on held-out test set" },
  { label: "Algorithms compared", value: "4", note: "Decision Tree · Random Forest · KNN · XGBoost" },
  { label: "Meteorological features", value: "5+", note: "Rainfall, cloud visibility, seasonal totals" },
];

const scenarios = [
  {
    tag: "Scenario 01",
    title: "Early warning & evacuation planning",
    body: "A meteorologist enters current rainfall and cloud visibility for a flood-prone district. The model returns a high probability of flooding, giving authorities hours of lead time to issue advisories.",
  },
  {
    tag: "Scenario 02",
    title: "Disaster response & resource allocation",
    body: "A relief coordinator monitors multiple regions in parallel during monsoon season. Instant risk classifications help prioritise where to move teams, boats, and supplies first.",
  },
  {
    tag: "Scenario 03",
    title: "Model validation & performance review",
    body: "A government analyst tests predictions against historical flood events. XGBoost reaches 96.55% accuracy, confirming the system is reliable enough for operational decision support.",
  },
];

function Overview() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroFlood}
            alt="Aerial view of a flooded river delta at dusk"
            width={1920}
            height={1280}
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-20 pb-32 md:pt-32 md:pb-44">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              A machine learning research project
            </p>
            <h1 className="mt-6 text-balance font-serif text-5xl leading-[1.05] text-foreground md:text-7xl lg:text-[5.5rem]">
              Reading the sky, before the river rises.
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              Rising Waters is a classification system trained on historical rainfall
              and weather data to predict flood events — giving disaster
              management teams the hours of warning that conventional forecasts
              often cannot.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition hover:opacity-90"
              >
                Predict flood chance
              </Link>
              <Link
                to="/results"
                className="inline-flex items-center justify-center rounded-full border border-border/80 bg-background/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:bg-secondary/60"
              >
                View model results
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-16 px-6">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </p>
              <p className="mt-4 font-serif text-5xl text-foreground">{s.value}</p>
              <p className="mt-3 text-sm text-muted-foreground">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              The problem
            </p>
            <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl">
              Floods happen faster than forecasts.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              Every year, floods claim thousands of lives and displace millions.
              Despite their recurring nature, conventional forecasting still
              struggles to warn communities early enough to act.
            </p>
            <p>
              This project closes that gap with a supervised classification model
              trained on annual rainfall, cloud visibility, and seasonal rainfall
              patterns. The output is a simple, actionable signal: <span className="text-foreground">flood risk, or no flood risk</span>.
            </p>
            <p>
              The best-performing model — <span className="font-mono text-accent">XGBoost</span> — is
              packaged inside a Flask application, ready for deployment on IBM
              Cloud and accessible to authorities from any location.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Where it's used
            </p>
            <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl">
              Three scenarios, one signal.
            </h2>
          </div>
          <Link
            to="/about"
            className="hidden text-sm text-muted-foreground hover:text-accent md:inline"
          >
            About the project →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {scenarios.map((s) => (
            <article
              key={s.tag}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface p-8 transition hover:border-accent/50 hover:bg-surface-elevated"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {s.tag}
              </p>
              <h3 className="mt-4 font-serif text-2xl text-foreground">{s.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-tide p-10 md:p-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary-foreground/70">
                Ready for deployment
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-primary-foreground md:text-5xl">
                A model, saved and served.
              </h2>
              <p className="mt-6 max-w-md text-primary-foreground/80">
                The trained XGBoost model and its fitted scaler are serialised
                with Joblib and served via a lightweight Flask app — four pages,
                one prediction endpoint, zero friction.
              </p>
            </div>
            <div className="grid gap-3 font-mono text-sm text-primary-foreground/90">
              {[
                "POST /predict",
                "load('floods.save')",
                "load('transform.save')",
                "→ chance.html | no_chance.html",
              ].map((line) => (
                <div
                  key={line}
                  className="rounded-lg border border-primary-foreground/20 bg-background/20 px-4 py-3 backdrop-blur"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
