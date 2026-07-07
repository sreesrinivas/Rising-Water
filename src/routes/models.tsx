import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/models")({
  head: () => ({
    meta: [
      { title: "Models — Rising Waters" },
      {
        name: "description",
        content: "Four classification algorithms compared for flood prediction: Decision Tree, Random Forest, KNN and XGBoost.",
      },
      { property: "og:title", content: "Models — Rising Waters" },
      {
        property: "og:description",
        content: "Decision Tree, Random Forest, KNN and XGBoost compared side by side on the flood prediction dataset.",
      },
    ],
  }),
  component: ModelsPage,
});

const models = [
  {
    name: "Decision Tree",
    accuracy: 96.55,
    role: "Baseline interpretable classifier",
    strengths: "Transparent splits, easy to inspect and explain.",
    weaknesses: "Prone to overfitting on noisy weather patterns.",
    tag: "Baseline",
  },
  {
    name: "Random Forest",
    accuracy: 96.55,
    role: "Ensemble of decision trees",
    strengths: "Reduces variance versus a single tree; robust to outliers.",
    weaknesses: "Larger memory footprint; less transparent than a single tree.",
    tag: "Ensemble",
  },
  {
    name: "K-Nearest Neighbors",
    accuracy: 93.1,
    role: "Instance-based classifier (k=5)",
    strengths: "No training phase; naturally adapts to local patterns.",
    weaknesses: "Sensitive to feature scaling and slower at prediction time.",
    tag: "Distance",
  },
  {
    name: "XGBoost",
    accuracy: 96.55,
    role: "Gradient-boosted trees",
    strengths: "Strong generalisation on structured data; corrects errors iteratively.",
    weaknesses: "More hyperparameters to tune; less immediately interpretable.",
    tag: "Selected",
    selected: true,
  },
];

function ModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Models
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl">
          Four algorithms. One picked to ship.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Every candidate was trained on the same preprocessed splits and
          measured with the same metrics. Three tied on accuracy — the
          tiebreaker was stability and generalisation on structured data.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {models.map((m) => (
          <article
            key={m.name}
            className={`relative flex flex-col rounded-2xl border p-8 transition ${
              m.selected
                ? "border-accent/60 bg-surface-elevated shadow-[0_0_60px_-20px_oklch(0.72_0.15_195/0.4)]"
                : "border-border bg-surface"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
                    m.selected
                      ? "bg-accent text-accent-foreground"
                      : "border border-border text-muted-foreground"
                  }`}
                >
                  {m.tag}
                </span>
                <h2 className="mt-4 font-serif text-3xl text-foreground">
                  {m.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Accuracy
                </p>
                <p className="font-serif text-4xl text-foreground">
                  {m.accuracy.toFixed(2)}
                  <span className="text-lg text-muted-foreground">%</span>
                </p>
              </div>
            </div>

            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-background/60">
              <div
                className={`h-full ${m.selected ? "bg-accent" : "bg-tide"}`}
                style={{ width: `${m.accuracy}%` }}
              />
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Strengths
                </dt>
                <dd className="mt-1 text-foreground">{m.strengths}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Trade-offs
                </dt>
                <dd className="mt-1 text-muted-foreground">{m.weaknesses}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <section className="mt-24 rounded-3xl border border-border bg-surface p-10 md:p-14">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Why XGBoost
            </p>
            <h2 className="mt-4 font-serif text-4xl text-foreground">
              Boosting beats a lucky tree.
            </h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Decision Tree, Random Forest, and XGBoost all reached the same
              headline accuracy on the held-out test set. XGBoost was selected
              because it combines many weak learners iteratively, correcting
              earlier mistakes on each round.
            </p>
            <p>
              The result is stronger generalisation on tabular meteorological
              data, less variance across resamples, and more predictable
              behaviour when new weather patterns arrive at inference time —
              exactly what an operational early-warning tool needs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
