import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology — Rising Waters" },
      {
        name: "description",
        content:
          "How Rising Waters was built: dataset, preprocessing, feature scaling and the modeling workflow for flood prediction.",
      },
      { property: "og:title", content: "Methodology — Rising Waters" },
      {
        property: "og:description",
        content: "Dataset collection, preprocessing and modeling workflow for the Rising Waters flood prediction system.",
      },
    ],
  }),
  component: MethodologyPage,
});

const epics = [
  {
    n: "01",
    title: "Data collection",
    body: "The flood prediction dataset was sourced from Kaggle and loaded into Jupyter for exploration. It contains meteorological features including annual rainfall, cloud visibility and seasonal rainfall (June–September) with a binary flood label.",
  },
  {
    n: "02",
    title: "Visualisation & analysis",
    body: "Univariate distribution plots surfaced skew and central tendency; box plots exposed outliers; multivariate heat maps revealed feature dependencies — informing which columns carry real signal for flood classification.",
  },
  {
    n: "03",
    title: "Preprocessing",
    body: "Missing values were audited with isnull(); outliers detected and treated using the IQR method with capping (rather than removal, to preserve dataset size); categorical values encoded via feature mapping and label encoding.",
  },
  {
    n: "04",
    title: "Split & scale",
    body: "Independent features (X) and target (y) separated. Data split into training and test sets. StandardScaler fitted on training data only and reused for the test set — the fitted scaler is saved so real-time inputs are transformed the same way.",
  },
  {
    n: "05",
    title: "Model building",
    body: "Four classifiers trained and evaluated in parallel: Decision Tree, Random Forest, K-Nearest Neighbors and XGBoost. Each measured with accuracy, confusion matrix and full classification report (precision, recall, F1, support).",
  },
  {
    n: "06",
    title: "Selection & deployment",
    body: "XGBoost selected for its generalisation on structured data and resistance to overfitting. Model saved as floods.save, scaler as transform.save, and served through a Flask web app ready for IBM Cloud deployment.",
  },
];

const features = [
  { name: "Annual rainfall", unit: "mm", note: "Primary long-run signal" },
  { name: "Cloud visibility", unit: "km", note: "Atmospheric conditions" },
  { name: "Seasonal rainfall", unit: "Jun–Sep, mm", note: "Monsoon intensity" },
  { name: "Temperature", unit: "°C", note: "Contextual weather" },
  { name: "Humidity", unit: "%", note: "Contextual weather" },
];

function MethodologyPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Methodology
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl">
          From raw rainfall to a saved model.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Six ordered stages take the project from a Kaggle dataset to a
          deployable Flask endpoint. Each stage is independently testable and
          reproducible.
        </p>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
        {epics.map((e) => (
          <article key={e.n} className="bg-surface p-8">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-sm text-accent">{e.n}</span>
              <h2 className="font-serif text-2xl text-foreground">{e.title}</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {e.body}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-24 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Features
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground">
            What the model sees.
          </h2>
          <p className="mt-6 text-muted-foreground">
            Five meteorological variables feed the classifier. All numeric,
            standardised, and derived from openly available weather
            observations.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-elevated text-left text-xs uppercase tracking-[0.15em] text-muted-foreground">
                <th className="px-6 py-4 font-medium">Feature</th>
                <th className="px-6 py-4 font-medium">Unit</th>
                <th className="px-6 py-4 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {features.map((f) => (
                <tr key={f.name} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 font-serif text-lg text-foreground">
                    {f.name}
                  </td>
                  <td className="px-6 py-4 font-mono text-sm text-accent">
                    {f.unit}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {f.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-24">
        <div className="rounded-3xl border border-border bg-surface p-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Feature scaling
          </p>
          <h2 className="mt-4 font-serif text-3xl text-foreground">
            One transform, applied twice.
          </h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            StandardScaler is fitted on the training split to learn each
            feature's mean and standard deviation. The same fitted scaler
            transforms the test set — and, critically, is saved to disk so that
            live inputs at prediction time are standardised in exactly the same
            way.
          </p>
          <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-background/60 p-6 font-mono text-sm text-muted-foreground">
{`from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
X_train = sc.fit_transform(X_train)
X_test  = sc.transform(X_test)
joblib.dump(sc, 'transform.save')`}
          </pre>
        </div>
      </section>

      {/* Visualizations Section */}
      <section className="mt-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Data Exploration & Analysis
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground">
            Univariate and Multivariate Visual Insights
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Plots dynamically generated from the historical meteorological dataset using Matplotlib and Seaborn.
          </p>
        </div>

        <div className="space-y-12">
          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <h3 className="font-serif text-2xl text-foreground mb-6">Feature Distributions (Univariate Analysis)</h3>
            <img src="/plots/distribution_plots.png" alt="Univariate distribution plots grid" className="mx-auto rounded-xl border border-border max-w-full" />
          </div>

          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <h3 className="font-serif text-2xl text-foreground mb-6">Outlier Analysis (Box Plots)</h3>
            <img src="/plots/box_plots.png" alt="Outlier detection box plots grid" className="mx-auto rounded-xl border border-border max-w-full" />
          </div>

          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <h3 className="font-serif text-2xl text-foreground mb-6">Multivariate Correlation Heatmap</h3>
            <img src="/plots/correlation_heatmap.png" alt="Multivariate correlation heatmap" className="mx-auto rounded-xl border border-border max-w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
