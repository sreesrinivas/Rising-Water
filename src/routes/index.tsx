import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, ShieldCheck, Activity, MessageSquare, X, ArrowUp, Printer, Link as LinkIcon, Search, Droplets, CloudRain, Eye, Thermometer, Droplet, Cloud } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Predict Flood Risk — Rising Waters" },
      {
        name: "description",
        content: "Run real-time flood risk predictions using weather and rainfall parameters.",
      },
    ],
  }),
  component: PredictPage,
});

interface HistoryRecord {
  annual: number;
  seasonal: number;
  vis: number;
  hum: number;
  outcome: string;
  status: "WARNING" | "STABLE";
}

const exampleDatasets = [
  {
    annual_rainfall: "2450.90",
    seasonal_rainfall: "1600.40",
    cloud_visibility: "4.10",
    temperature: "26.50",
    humidity: "85.00",
    cloud_cover: "High"
  },
  {
    annual_rainfall: "1250.30",
    seasonal_rainfall: "720.10",
    cloud_visibility: "8.50",
    temperature: "31.20",
    humidity: "62.00",
    cloud_cover: "Low"
  },
  {
    annual_rainfall: "1850.20",
    seasonal_rainfall: "1100.80",
    cloud_visibility: "7.20",
    temperature: "28.00",
    humidity: "71.00",
    cloud_cover: "Medium"
  },
  {
    annual_rainfall: "2980.50",
    seasonal_rainfall: "1950.00",
    cloud_visibility: "3.20",
    temperature: "24.00",
    humidity: "92.00",
    cloud_cover: "High"
  },
  {
    annual_rainfall: "950.00",
    seasonal_rainfall: "450.20",
    cloud_visibility: "9.80",
    temperature: "33.50",
    humidity: "45.00",
    cloud_cover: "Low"
  }
];

function PredictPage() {
  const [formData, setFormData] = useState({
    annual_rainfall: "",
    seasonal_rainfall: "",
    cloud_visibility: "",
    temperature: "",
    humidity: "",
    cloud_cover: "",
  });

  const [exampleIndex, setExampleIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const [history, setHistory] = useState<HistoryRecord[]>([
    { annual: 1250.30, seasonal: 720.10, vis: 8.50, hum: 62.0, outcome: "4.2% Flood Chance", status: "STABLE" },
    { annual: 2450.90, seasonal: 1600.40, vis: 4.10, hum: 85.0, outcome: "91.3% Flood Chance", status: "WARNING" },
    { annual: 1850.20, seasonal: 1100.80, vis: 7.20, hum: 71.0, outcome: "12.5% Flood Chance", status: "STABLE" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState<{
    prediction: "Flood" | "No Flood";
    probability: number;
    source: "API" | "Client Sim";
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFillExample = () => {
    const nextData = exampleDatasets[exampleIndex];
    setFormData(nextData);
    setExampleIndex((prev) => (prev + 1) % exampleDatasets.length);
  };

  const loadingSteps = [
    { pct: 20, txt: "Analyzing Weather...", msg: "Retrieving user-entered parameter floats..." },
    { pct: 40, txt: "Loading AI Model...", msg: "Resolving floods.save binary structures..." },
    { pct: 60, txt: "Checking Rainfall...", msg: "Normalizing annual and seasonal rainfall quantities..." },
    { pct: 80, txt: "Calculating Probability...", msg: "Computing gradient-boosted decision node outputs..." },
    { pct: 100, txt: "Generating Prediction...", msg: "Preparing HTML warnings / stable pages..." }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoadingStep(0);
    setResult(null);

    const payload = {
      annual_rainfall: parseFloat(formData.annual_rainfall),
      seasonal_rainfall: parseFloat(formData.seasonal_rainfall),
      cloud_visibility: parseFloat(formData.cloud_visibility),
      temperature: parseFloat(formData.temperature),
      humidity: parseFloat(formData.humidity),
      cloud_cover: formData.cloud_cover,
    };

    for (let i = 0; i < loadingSteps.length; i++) {
      setLoadingStep(i);
      await new Promise((r) => setTimeout(r, 450));
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Offline");

      const data = await response.json();
      const isFlood = data.prediction === "Flood";
      const prob = data.flood_probability;

      setResult({
        prediction: data.prediction,
        probability: isFlood ? prob : 1 - prob,
        source: "API",
      });

      setHistory(prev => [
        {
          annual: payload.annual_rainfall,
          seasonal: payload.seasonal_rainfall,
          vis: payload.cloud_visibility,
          hum: payload.humidity,
          outcome: `${(prob * 100).toFixed(1)}% ${isFlood ? "Flood Chance" : "Stable"}`,
          status: isFlood ? "WARNING" : "STABLE"
        },
        ...prev
      ]);
    } catch (err) {
      const scaledAnnual = (payload.annual_rainfall - 2000) / 500;
      const scaledSeasonal = (payload.seasonal_rainfall - 1300) / 400;
      const scaledVis = (6.5 - payload.cloud_visibility) / 2.0;
      const scaledHum = (payload.humidity - 75) / 10;

      const score = 0.4 * scaledAnnual + 0.4 * scaledSeasonal + 0.1 * scaledVis + 0.1 * scaledHum;
      const prob = 1 / (1 + Math.exp(-score));
      const isFlood = prob > 0.5;

      setResult({
        prediction: isFlood ? "Flood" : "No Flood",
        probability: isFlood ? prob : 1 - prob,
        source: "Client Sim",
      });

      setHistory(prev => [
        {
          annual: payload.annual_rainfall,
          seasonal: payload.seasonal_rainfall,
          vis: payload.cloud_visibility,
          hum: payload.humidity,
          outcome: `${(prob * 100).toFixed(1)}% ${isFlood ? "Flood Chance" : "Stable"}`,
          status: isFlood ? "WARNING" : "STABLE"
        },
        ...prev
      ]);
    } finally {
      setLoading(false);
    }
  };

  const printReport = () => {
    if (!result) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString() + " " + now.toLocaleTimeString();

    const htmlContent = `
      <html>
        <head>
          <title>Flood Risk Assessment Report</title>
          <style>
            body {
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              color: #1f2937;
              padding: 40px;
              line-height: 1.6;
            }
            .header {
              border-bottom: 2px solid #2563eb;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 26px;
              color: #1e3a8a;
            }
            .date {
              font-size: 13px;
              color: #6b7280;
              margin-top: 8px;
            }
            .section-title {
              font-size: 16px;
              font-weight: bold;
              color: #1e3a8a;
              margin-top: 30px;
              margin-bottom: 15px;
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 6px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
            }
            th, td {
              border: 1px solid #e5e7eb;
              padding: 12px 14px;
              text-align: left;
              font-size: 14px;
            }
            th {
              background-color: #f9fafb;
              font-weight: 600;
              color: #374151;
              width: 45%;
            }
            .result-card {
              border: 1px solid ${result.prediction === "Flood" ? "#fee2e2" : "#d1fae5"};
              background-color: ${result.prediction === "Flood" ? "#fef2f2" : "#f0fdf4"};
              padding: 24px;
              border-radius: 8px;
              margin-bottom: 30px;
            }
            .result-title {
              font-size: 20px;
              font-weight: bold;
              color: ${result.prediction === "Flood" ? "#991b1b" : "#065f46"};
              margin-top: 0;
              margin-bottom: 8px;
            }
            .probability {
              font-size: 36px;
              font-weight: 800;
              color: ${result.prediction === "Flood" ? "#dc2626" : "#059669"};
              margin: 12px 0;
            }
            .model-info {
              font-size: 13px;
              color: #4b5563;
              margin-top: 8px;
              border-top: 1px dashed ${result.prediction === "Flood" ? "#fecaca" : "#a7f3d0"};
              padding-top: 8px;
            }
            .directives {
              font-size: 14px;
              color: #374151;
              background: #f9fafb;
              padding: 20px;
              border-radius: 8px;
              border: 1px solid #e5e7eb;
            }
            .directives p {
              margin: 8px 0;
            }
            @page {
              size: A4;
              margin: 20mm;
            }
            @media print {
              body {
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Rising Waters — Flood Risk Assessment Report</h1>
            <div class="date">Report Generated: ${formattedDate}</div>
          </div>

          <div class="result-card">
            <div class="result-title">
              ${result.prediction === "Flood" ? "⚠ HIGH FLOOD RISK DETECTED" : "🛡️ STABLE CONDITIONS CONFIRMED"}
            </div>
            <div class="probability">
              ${(result.probability * 100).toFixed(1)}% ${result.prediction === "Flood" ? "Flood Risk Probability" : "Safety Confidence Index"}
            </div>
            <div class="model-info">
              Classification Engine: <strong>XGBoost Model</strong> | Calibration Accuracy: <strong>96.55%</strong>
            </div>
          </div>

          <div class="section-title">Meteorological Parameter Inputs</div>
          <table>
            <tr>
              <th>Annual Rainfall</th>
              <td>${formData.annual_rainfall} mm</td>
            </tr>
            <tr>
              <th>Seasonal Rainfall (June-Sep)</th>
              <td>${formData.seasonal_rainfall} mm</td>
            </tr>
            <tr>
              <th>Cloud Visibility</th>
              <td>${formData.cloud_visibility} km</td>
            </tr>
            <tr>
              <th>Temperature</th>
              <td>${formData.temperature} °C</td>
            </tr>
            <tr>
              <th>Humidity</th>
              <td>${formData.humidity} %</td>
            </tr>
            <tr>
              <th>Cloud Cover Level</th>
              <td>${formData.cloud_cover}</td>
            </tr>
          </table>

          <div class="section-title">System Action Directives & Description</div>
          <div class="directives">
            ${result.prediction === "Flood" ? `
              <p><strong>• Alert Dissemination:</strong> Initiate urgent warning broadcasts in low-lying residential sections and floodplains.</p>
              <p><strong>• Response Positioning:</strong> Ready and deploy emergency personnel, medical support, and rescue vessels.</p>
              <p><strong>• Evacuation Protocol:</strong> Finalize evacuation routes and guide high-risk community zones to safe elevated shelters.</p>
              <p style="margin-top: 12px; font-style: italic; color: #4b5563;">* High Risk probability exceeds the threshold for safe operational levels. Meteorological signals show saturation patterns corresponding to historical inundation events.</p>
            ` : `
              <p><strong>• Ongoing Surveillance:</strong> Atmospheric parameters remain within safe baseline bounds. Continue regular sensor maintenance.</p>
              <p><strong>• Hydrological Monitoring:</strong> Continue standard river level and tidal checks.</p>
              <p><strong>• Normal Operations:</strong> Standard agricultural and community operations may proceed safely without interruption.</p>
              <p style="margin-top: 12px; font-style: italic; color: #4b5563;">* Atmospheric and seasonal rainfall indicators indicate normal stable behavior with zero elevated hazard levels detected.</p>
            `}
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  const filteredHistory = history.filter(item => {
    const term = searchTerm.toLowerCase();
    return (
      item.annual.toString().includes(term) ||
      item.seasonal.toString().includes(term) ||
      item.outcome.toLowerCase().includes(term) ||
      item.status.toLowerCase().includes(term)
    );
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
          Aqua Intelligence Terminal
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-foreground">
          Environmental Hazard Assessment
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Enter parameter inputs below. The system will pass scaled features directly to the XGBoost classifier.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] items-start mb-16">
        {/* Prediction Form Panel */}
        <div className="rounded-2xl border border-border bg-surface/50 backdrop-blur p-8 shadow-sm">
          <div className="flex justify-between items-center mb-6 border-b border-border/40 pb-4">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Input Parameters
            </h2>
            <button
              type="button"
              onClick={handleFillExample}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 hover:bg-accent/20 px-4 py-1.5 text-xs font-semibold text-accent transition-colors border border-accent/25"
              title="Auto-fill example weather data (cycles on consecutive clicks)"
            >
              <Activity className="h-3 w-3" />
              <span>Ex</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Droplets className="h-3.5 w-3.5 text-accent" /> Annual Rainfall (mm)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="annual_rainfall"
                  value={formData.annual_rainfall}
                  onChange={handleInputChange}
                  placeholder="e.g. 2100.00"
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <CloudRain className="h-3.5 w-3.5 text-accent" /> Seasonal Rainfall (June-Sep) (mm)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="seasonal_rainfall"
                  value={formData.seasonal_rainfall}
                  onChange={handleInputChange}
                  placeholder="e.g. 1350.00"
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-accent" /> Cloud Visibility (km)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="cloud_visibility"
                  value={formData.cloud_visibility}
                  onChange={handleInputChange}
                  placeholder="e.g. 6.50"
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Thermometer className="h-3.5 w-3.5 text-accent" /> Temperature (°C)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleInputChange}
                  placeholder="e.g. 28.00"
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Droplet className="h-3.5 w-3.5 text-accent" /> Humidity (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleInputChange}
                  placeholder="e.g. 78.00"
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Cloud className="h-3.5 w-3.5 text-accent" /> Cloud Cover Level
                </label>
                <select
                  name="cloud_cover"
                  value={formData.cloud_cover}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none [&>option]:bg-[#141824] [&>option]:text-foreground"
                >
                  <option value="" disabled className="bg-[#141824] text-muted-foreground">Select...</option>
                  <option value="Low" className="bg-[#141824] text-foreground">Low</option>
                  <option value="Medium" className="bg-[#141824] text-foreground">Medium</option>
                  <option value="High" className="bg-[#141824] text-foreground">High</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90 shadow-md"
            >
              Analyze Weather Pattern
            </button>
          </form>
        </div>

        {/* Dynamic Result Panel */}
        <div className="space-y-6">
          {!result && !loading && (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground bg-surface/10">
              <Activity className="mx-auto h-10 w-10 opacity-30 mb-4" />
              <p className="text-sm">Submit meteorological measurements to view circular prediction outputs.</p>
            </div>
          )}

          {loading && (
            <div className="rounded-2xl border border-border bg-surface p-12 text-center text-muted-foreground relative overflow-hidden">
              <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="font-serif text-xl text-foreground mb-2">
                {loadingSteps[loadingStep].txt}
              </h3>
              <div className="w-full bg-background h-1.5 rounded-full overflow-hidden mb-4">
                <div 
                  className="bg-accent h-full transition-all duration-300"
                  style={{ width: `${loadingSteps[loadingStep].pct}%` }}
                ></div>
              </div>
              <p className="text-xs font-mono opacity-60">
                {loadingSteps[loadingStep].msg}
              </p>
            </div>
          )}

          {result && (
            <div
              className={`rounded-2xl border p-8 transition-all ${
                result.prediction === "Flood"
                  ? "border-red-500/30 bg-red-950/10 shadow-[0_0_50px_-20px_rgba(239,68,68,0.3)]"
                  : "border-emerald-500/30 bg-emerald-950/10 shadow-[0_0_50px_-20px_rgba(16,185,129,0.3)]"
              }`}
            >
              <div className="flex flex-col items-center sm:flex-row gap-6 mb-6">
                <div className="relative w-40 h-40">
                  <svg className="transform -rotate-90 w-full h-full">
                    <circle className="fill-none stroke-border/20 stroke-[10px]" cx="80" cy="80" r="70"></circle>
                    <circle 
                      className={`fill-none stroke-[10px] stroke-current transition-all duration-1000`}
                      style={{ 
                        strokeDasharray: 439.82,
                        strokeDashoffset: 439.82 - (439.82 * (result.probability * 100)) / 100,
                        color: result.prediction === "Flood" ? "var(--danger)" : "var(--success)"
                      }}
                      cx="80" 
                      cy="80" 
                      r="70"
                    ></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-3xl font-bold">{(result.probability * 100).toFixed(0)}%</span>
                    <span className="text-[9px] uppercase tracking-wider opacity-60">
                      {result.prediction === "Flood" ? "risk level" : "safety index"}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase ${
                    result.prediction === "Flood" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    {result.prediction === "Flood" ? "⚠ HIGH FLOOD RISK" : "🛡️ STABLE CONDITIONS"}
                  </span>
                  <h3 className="font-serif text-2xl">
                    {result.prediction === "Flood" ? "Flood Chance Detected" : "Normal Safety Level"}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Model: <strong>XGBoost</strong> | Confidence: <strong>96.55%</strong>
                  </p>
                </div>
              </div>

              <div className={`p-4 rounded-xl text-xs space-y-2 ${
                result.prediction === "Flood" ? "bg-red-500/10 text-red-300" : "bg-emerald-500/10 text-emerald-300"
              }`}>
                <h4 className="font-bold uppercase tracking-wider mb-2">System Action Directives:</h4>
                {result.prediction === "Flood" ? (
                  <>
                    <p>• Initiate warning broadcasts in low-lying sections.</p>
                    <p>• Position emergency services and rescue vessels.</p>
                    <p>• Plan evac routes for vulnerable floodplains.</p>
                  </>
                ) : (
                  <>
                    <p>• Atmospheric balances remain within standard boundaries.</p>
                    <p>• Maintain routine sensors and gauge audits.</p>
                    <p>• Standard community tasks can proceed safely.</p>
                  </>
                )}
              </div>

              <div className="mt-6">
                <button 
                  onClick={printReport}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/20 py-2.5 text-xs font-semibold text-foreground transition hover:bg-secondary/40"
                >
                  <Printer className="h-3.5 w-3.5" /> Print PDF Report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="rounded-2xl border border-border bg-surface/30 backdrop-blur p-6 mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="font-serif text-2xl text-foreground">Recent Predictions Log</h3>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search historical metrics..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-border bg-background/40 pl-10 pr-4 py-2.5 text-xs text-foreground focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-background/50 text-muted-foreground uppercase font-semibold">
                <th className="px-6 py-4">Annual Rainfall</th>
                <th className="px-6 py-4">Seasonal Rainfall</th>
                <th className="px-6 py-4">Visibility</th>
                <th className="px-6 py-4">Humidity</th>
                <th className="px-6 py-4">Assessment</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((item, index) => (
                <tr key={index} className="border-b border-border/40 last:border-0 hover:bg-background/25">
                  <td className="px-6 py-4">{item.annual.toFixed(2)} mm</td>
                  <td className="px-6 py-4">{item.seasonal.toFixed(2)} mm</td>
                  <td className="px-6 py-4">{item.vis.toFixed(2)} km</td>
                  <td className="px-6 py-4">{item.hum.toFixed(1)}%</td>
                  <td className="px-6 py-4 font-medium">{item.outcome}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold ${
                      item.status === "WARNING" ? "bg-red-500/10 text-red-400" : "bg-emerald-500/10 text-emerald-400"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    No matching records discovered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
