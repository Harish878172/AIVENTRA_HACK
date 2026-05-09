import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { UploadCloud, FileText, Brain, Activity, Target, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/autopsy")({
  component: AutopsyPage,
  head: () => ({ meta: [{ title: "Autopsy Analysis — Forensic AI" }, { name: "description", content: "AI analysis of autopsy reports & medical findings." }] }),
});

const findings = [
  { l: "Blunt force trauma to occipital region", c: 96 },
  { l: "Defensive wounds on forearms", c: 92 },
  { l: "Petechial hemorrhaging in eyes", c: 88 },
  { l: "Bruising consistent with strangulation", c: 84 },
];

const keywords = ["asphyxiation", "blunt trauma", "petechiae", "ligature mark", "subdural hematoma", "rigor mortis"];

function AutopsyPage() {
  return (
    <DashboardLayout title="Autopsy Analysis" subtitle="AI-driven medical findings extraction & cause-of-death reasoning">
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card neon-border rounded-2xl p-8 lg:col-span-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-rgb opacity-[0.04]" />
          <div className="relative text-center py-10 border-2 border-dashed border-glass-border rounded-2xl">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-primary-gradient grid place-items-center glow-cyan animate-float">
              <UploadCloud className="h-7 w-7 text-background" />
            </div>
            <div className="mt-4 font-semibold text-lg">Drop forensic report PDF here</div>
            <div className="text-xs text-muted-foreground mt-1">or click to browse · max 50MB · PDF, DOCX</div>
            <button className="mt-5 px-5 py-2 rounded-xl bg-primary-gradient text-background text-sm font-semibold transition-smooth hover:glow-magenta">Upload Report</button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[{l:"autopsy_FRS-0891.pdf", s:"3.2 MB"},{l:"medical_history.pdf",s:"1.1 MB"},{l:"toxicology.pdf",s:"820 KB"}].map((f) => (
              <div key={f.l} className="glass rounded-xl p-3 flex items-center gap-3">
                <FileText className="h-5 w-5 text-cyan" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate">{f.l}</div>
                  <div className="text-[10px] text-muted-foreground">{f.s} · processed</div>
                </div>
                <span className="h-2 w-2 rounded-full bg-safe" />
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
                strokeDasharray={`${2*Math.PI*50*0.94} ${2*Math.PI*50}`} strokeLinecap="round" />
            </svg>
            <div className="absolute text-center">
              <div className="text-3xl font-bold">94%</div>
              <div className="text-[10px] text-muted-foreground">Diagnostic confidence</div>
            </div>
          </div>
          <div className="mt-2 glass rounded-lg p-3 text-xs text-muted-foreground">
            Cross-validated against 12,400 case patterns.
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><Activity className="h-5 w-5 text-cyan" /><h3 className="font-bold">Extracted Medical Findings</h3></div>
          <div className="mt-4 space-y-3">
            {findings.map((f) => (
              <div key={f.l}>
                <div className="flex justify-between text-xs"><span>{f.l}</span><span className="font-mono text-cyan">{f.c}%</span></div>
                <div className="h-1.5 mt-1 bg-glass rounded-full overflow-hidden">
                  <div className="h-full bg-rgb" style={{ width: `${f.c}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><Target className="h-5 w-5 text-magenta" /><h3 className="font-bold">Probable Cause of Death</h3></div>
          <div className="mt-4 glass rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Primary</div>
            <div className="mt-1 text-lg font-bold text-gradient">Asphyxiation by manual strangulation</div>
            <div className="mt-2 text-xs text-safe">AI Confidence: 92.4% · Corroborated by 4 indicators</div>
          </div>
          <div className="mt-3 glass rounded-xl p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Secondary</div>
            <div className="mt-1 text-sm font-semibold">Blunt force cranial trauma (peri-mortem)</div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {keywords.map((k) => (
              <span key={k} className="text-[11px] px-2.5 py-1 rounded-full glass border border-glass-border text-cyan">#{k}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="glass-card neon-border rounded-2xl p-6">
        <div className="flex items-center gap-2"><Brain className="h-5 w-5 text-violet" /><h3 className="font-bold">AI Reasoning Panel</h3>
          <span className="ml-auto text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-warning/20 text-warning flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> High Caution</span>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
          {[
            { t: "Pattern Match", d: "Injury distribution matches known strangulation cases with 92.4% similarity to baseline forensic dataset." },
            { t: "Timeline Correlation", d: "Estimated time of death (20:45 – 21:15) aligns with suspect's CCTV entry at 20:15 within 3σ window." },
            { t: "Anomaly Note", d: "Bruise gradient suggests struggle ≥45 seconds — inconsistent with witness statement of 'instant collapse'." },
          ].map((c) => (
            <div key={c.t} className="glass rounded-xl p-4">
              <div className="text-xs text-cyan font-semibold">{c.t}</div>
              <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{c.d}</div>
            </div>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
