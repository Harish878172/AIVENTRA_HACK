import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { UploadCloud, FileText, Brain, Activity, Target, AlertTriangle, CheckCircle2, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/autopsy")({
  component: AutopsyPage,
  head: () => ({ meta: [{ title: "Autopsy Analysis — Forensic AI" }, { name: "description", content: "AI analysis of autopsy reports & medical findings." }] }),
});

const injuryPatterns = [
  { l: "Ligature marks (anterior neck)", c: 96, severity: "critical" },
  { l: "Petechial hemorrhage (conjunctiva)", c: 94, severity: "critical" },
  { l: "Blunt trauma — occipital region", c: 91, severity: "critical" },
  { l: "Defensive contusions (forearms)", c: 88, severity: "warning" },
  { l: "Subdural hematoma (mild)", c: 82, severity: "warning" },
  { l: "Abrasions (right wrist)", c: 76, severity: "warning" },
  { l: "Hyoid bone — micro-fracture", c: 71, severity: "warning" },
];

const medicalObservations = [
  { l: "Cyanosis", v: "Marked, facial", t: "critical" },
  { l: "Pulmonary edema", v: "Bilateral, moderate", t: "warning" },
  { l: "Vascular congestion", v: "Cerebral, severe", t: "critical" },
  { l: "Rigor mortis", v: "Partial — jaw, neck", t: "violet" },
  { l: "Lividity", v: "Fixed, posterior", t: "magenta" },
  { l: "Hemorrhage volume", v: "≈ 320 mL", t: "warning" },
];

const keywords = ["asphyxiation", "strangulation", "petechiae", "ligature mark", "subdural hematoma", "cyanosis", "hyoid fracture", "defensive wounds"];

function AutopsyPage() {
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState([
    { l: "autopsy_FRS-0891.pdf", s: "3.2 MB", status: "processed" },
    { l: "medical_history.pdf", s: "1.1 MB", status: "processed" },
    { l: "toxicology.pdf", s: "820 KB", status: "processing" },
  ]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDrag(false);
    const list = Array.from(e.dataTransfer.files).slice(0, 5);
    setFiles((prev) => [
      ...list.map((f) => ({ l: f.name, s: `${(f.size / 1024 / 1024).toFixed(1)} MB`, status: "queued" })),
      ...prev,
    ]);
  }, []);

  return (
    <DashboardLayout title="Autopsy Analysis" subtitle="AI-driven medical findings extraction & cause-of-death reasoning">
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card neon-border rounded-2xl p-6 lg:col-span-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-rgb opacity-[0.04]" />
          <label
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            className={`relative block text-center py-10 border-2 border-dashed rounded-2xl cursor-pointer transition-smooth ${
              drag ? "border-cyan bg-cyan/10 glow-cyan" : "border-glass-border hover:border-cyan/50"
            }`}
          >
            <input type="file" multiple accept=".pdf,.docx,.txt" className="hidden"
              onChange={(e) => {
                const list = Array.from(e.target.files ?? []).slice(0, 5);
                setFiles((prev) => [
                  ...list.map((f) => ({ l: f.name, s: `${(f.size / 1024 / 1024).toFixed(1)} MB`, status: "queued" })),
                  ...prev,
                ]);
              }}
            />
            <div className="mx-auto h-16 w-16 rounded-2xl bg-primary-gradient grid place-items-center glow-cyan animate-float">
              <UploadCloud className="h-7 w-7 text-background" />
            </div>
            <div className="mt-4 font-semibold text-lg">Drop forensic PDF / DOCX here</div>
            <div className="text-xs text-muted-foreground mt-1">unstructured forensic reports · max 50 MB · multi-file supported</div>
            <div className="mt-5 inline-flex px-5 py-2 rounded-xl bg-primary-gradient text-background text-sm font-semibold transition-smooth hover:glow-magenta">Browse files</div>
          </label>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
            {files.map((f) => (
              <div key={f.l} className="glass rounded-xl p-3 flex items-center gap-3">
                <FileText className="h-5 w-5 text-cyan shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">{f.l}</div>
                  <div className="text-[10px] text-muted-foreground">{f.s} · {f.status}</div>
                </div>
                <span className={`h-2 w-2 rounded-full ${f.status === "processed" ? "bg-safe" : f.status === "processing" ? "bg-warning animate-pulse" : "bg-cyan animate-pulse"}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-violet" />
            <h3 className="font-bold">AI Confidence</h3>
          </div>
          <div className="relative mt-4 h-40 grid place-items-center">
            <svg viewBox="0 0 120 120" className="-rotate-90 h-40 w-40">
              <circle cx="60" cy="60" r="50" stroke="var(--glass-border)" strokeWidth="10" fill="none" />
              <circle cx="60" cy="60" r="50" stroke="var(--neon-cyan)" strokeWidth="10" fill="none"
                strokeDasharray={`${2 * Math.PI * 50 * 0.94} ${2 * Math.PI * 50}`} strokeLinecap="round" />
            </svg>
            <div className="absolute text-center">
              <div className="text-3xl font-bold">94%</div>
              <div className="text-[10px] text-muted-foreground">Diagnostic confidence</div>
            </div>
          </div>
          <div className="mt-2 glass rounded-lg p-3 text-xs text-muted-foreground">
            Cross-validated against 12,400 case patterns · NLP entity extraction across 6 forensic languages.
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><Activity className="h-5 w-5 text-cyan" /><h3 className="font-bold">Extracted Injury Patterns</h3></div>
          <div className="mt-4 space-y-3">
            {injuryPatterns.map((f) => (
              <div key={f.l}>
                <div className="flex justify-between text-xs items-center">
                  <span className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full bg-${f.severity}`} />
                    {f.l}
                  </span>
                  <span className="font-mono text-cyan">{f.c}%</span>
                </div>
                <div className="h-1.5 mt-1 bg-glass rounded-full overflow-hidden">
                  <div className="h-full bg-rgb" style={{ width: `${f.c}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><Stethoscope className="h-5 w-5 text-magenta" /><h3 className="font-bold">Medical Observations</h3></div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {medicalObservations.map((o) => (
              <div key={o.l} className="glass rounded-xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{o.l}</div>
                <div className={`text-sm font-semibold mt-0.5 text-${o.t}`}>{o.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><Target className="h-5 w-5 text-magenta" /><h3 className="font-bold">Probable Cause of Death</h3></div>
          <div className="mt-4 glass rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Primary</div>
            <div className="mt-1 text-lg font-bold text-gradient">Asphyxiation by manual strangulation</div>
            <div className="mt-2 text-xs text-safe flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> AI Confidence: 92.4% · 4 corroborating indicators</div>
          </div>
          <div className="mt-3 glass rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Secondary contributing</div>
            <div className="mt-1 text-sm font-semibold">Blunt force cranial trauma (peri-mortem)</div>
            <div className="text-[11px] text-muted-foreground">Confidence 71% · likely struggle artifact</div>
          </div>
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Forensic keyword highlights</div>
            <div className="flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span key={k} className="text-[11px] px-2.5 py-1 rounded-full glass border border-glass-border text-cyan">#{k}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card neon-border rounded-2xl p-6">
          <div className="flex items-center gap-2"><Brain className="h-5 w-5 text-violet" /><h3 className="font-bold">Explainable AI Reasoning</h3>
            <span className="ml-auto text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-warning/20 text-warning flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> High Caution</span>
          </div>
          <div className="mt-4 space-y-3">
            {[
              { t: "Pattern Match", d: "Injury distribution matches known strangulation cases (92.4% similarity to baseline forensic dataset of 12,400)." },
              { t: "Timeline Correlation", d: "Estimated TOD (20:45–21:15) aligns with suspect's CCTV entry at 20:15 within a 3σ window." },
              { t: "Anomaly Note", d: "Bruise gradient suggests struggle ≥45 s — inconsistent with witness statement of 'instant collapse'." },
              { t: "Counter-evidence", d: "Toxicology negative for sedatives — rules out chemical incapacitation hypothesis." },
            ].map((c) => (
              <div key={c.t} className="glass rounded-xl p-3">
                <div className="text-xs text-cyan font-semibold">{c.t}</div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
