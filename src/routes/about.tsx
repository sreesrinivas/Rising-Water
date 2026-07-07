import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Rising Waters" },
      {
        name: "description",
        content: "The team, tools and intent behind Rising Waters — a machine learning approach to flood prediction.",
      },
      { property: "og:title", content: "About — Rising Waters" },
      {
        property: "og:description",
        content: "Why we built Rising Waters and the stack behind it.",
      },
    ],
  }),
  component: AboutPage,
});

const stack = [
  { name: "Python", role: "Language" },
  { name: "NumPy · Pandas", role: "Data manipulation" },
  { name: "Matplotlib · Seaborn", role: "Visualisation" },
  { name: "scikit-learn", role: "Preprocessing & models" },
  { name: "XGBoost", role: "Gradient boosting" },
  { name: "Flask", role: "Web application" },
  { name: "Joblib", role: "Model serialisation" },
  { name: "IBM Cloud", role: "Deployment target" },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            About the project
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl">
            Data-driven preparedness for a wetter world.
          </h1>
          <div className="mt-8 space-y-5 text-lg text-muted-foreground">
            <p>
              Climate change, unpredictable weather patterns, rapid
              urbanisation, deforestation and inadequate drainage have made
              floods more frequent and more severe. The consequences ripple
              through lives, homes, agriculture and infrastructure.
            </p>
            <p>
              Rising Waters is a research project that applies supervised
              classification to historical rainfall and weather data to detect
              trends and generate early warnings. Its purpose is simple:
              support government agencies, disaster management authorities and
              local communities in taking proactive action.
            </p>
            <p>
              Beyond emergency response, the same signal informs resource
              allocation, infrastructure planning and long-term environmental
              management — helping identify high-risk areas before, not after,
              the next event.
            </p>
          </div>
        </div>

        <aside className="rounded-3xl border border-border bg-surface p-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Stack
          </p>
          <ul className="mt-6 divide-y divide-border">
            {stack.map((s) => (
              <li key={s.name} className="flex items-center justify-between py-3">
                <span className="font-serif text-lg text-foreground">
                  {s.name}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {s.role}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="mt-24 grid gap-6 md:grid-cols-3">
        {[
          {
            n: "01",
            title: "Data-driven",
            body: "Every decision — from feature selection to the final algorithm — is grounded in measured performance on real historical data.",
          },
          {
            n: "02",
            title: "Reproducible",
            body: "Preprocessing steps, split, scaler and model are all serialised. Anyone can retrain, verify and extend the pipeline.",
          },
          {
            n: "03",
            title: "Deployable",
            body: "Packaged behind a small Flask app with clear input and result pages, ready for a scalable IBM Cloud deployment.",
          },
        ].map((v) => (
          <article
            key={v.n}
            className="rounded-2xl border border-border bg-surface p-8"
          >
            <p className="font-mono text-sm text-accent">{v.n}</p>
            <h3 className="mt-3 font-serif text-2xl text-foreground">
              {v.title}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">{v.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
