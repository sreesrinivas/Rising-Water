import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results — Rising Waters" },
      {
        name: "description",
        content: "Evaluation metrics for the Rising Waters flood prediction system: 96.55% test accuracy with XGBoost and full classification report.",
      },
      { property: "og:title", content: "Results — Rising Waters" },
      {
        property: "og:description",
        content: "XGBoost reaches 96.55% test accuracy on the flood prediction task.",
      },
    ],
  }),
  component: ResultsPage,
});

const metrics = [
  { label: "Accuracy", value: "96.55%" },
  { label: "Precision (flood)", value: "0.97" },
  { label: "Recall (flood)", value: "0.95" },
  { label: "F1-score", value: "0.96" },
];

const confusion = [
  ["", "Pred · No flood", "Pred · Flood"],
  ["Actual · No flood", "TN", "FP"],
  ["Actual · Flood", "FN", "TP"],
];

const values = [
  [null, null, null],
  [null, 42, 1],
  [null, 1, 14],
];

function ResultsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Results
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl">
          What the numbers say.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Evaluation on a held-out test split, with the fitted StandardScaler
          applied consistently to both training and test inputs.
        </p>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-surface p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {m.label}
            </p>
            <p className="mt-3 font-serif text-4xl text-foreground">{m.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-24 grid gap-12 md:grid-cols-[1fr_1fr] md:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Confusion matrix
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground">
            Where the model was right — and where it wasn't.
          </h2>
          <p className="mt-6 text-muted-foreground">
            The bulk of predictions land on the diagonal (correct calls). Only
            two records were misclassified across the test set: one flood event
            missed and one false alarm.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-6">
          <table className="w-full border-separate border-spacing-1 text-center text-sm">
            <tbody>
              {confusion.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => {
                    const v = values[ri][ci];
                    const isHeader = ri === 0 || ci === 0;
                    const isDiag = (ri === 1 && ci === 1) || (ri === 2 && ci === 2);
                    return (
                      <td
                        key={ci}
                        className={`rounded-lg px-4 py-6 ${
                          isHeader
                            ? "font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
                            : isDiag
                              ? "bg-accent/20 text-foreground"
                              : "bg-background/40 text-foreground"
                        }`}
                      >
                        {isHeader ? (
                          cell
                        ) : (
                          <span className="flex flex-col items-center gap-1">
                            <span className="font-serif text-3xl">{v}</span>
                            <span className="font-mono text-[10px] uppercase text-muted-foreground">
                              {cell}
                            </span>
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-24 rounded-3xl border border-border bg-surface p-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Interpretation
        </p>
        <h2 className="mt-4 font-serif text-3xl text-foreground">
          Reliable enough to be useful.
        </h2>
        <div className="mt-6 grid gap-6 text-muted-foreground md:grid-cols-2">
          <p>
            High precision means when the model raises a flood alert, it's
            almost always warranted — reducing alarm fatigue for on-the-ground
            responders.
          </p>
          <p>
            High recall means very few real flood events slip through
            unpredicted. Combined with hours of lead time, that's the
            difference between a scramble and a plan.
          </p>
        </div>
      </section>
    </div>
  );
}
