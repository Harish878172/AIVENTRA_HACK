import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { TODEstimation } from "@/components/forensic/TODEstimation";
import { EvidenceCorrelation } from "@/components/forensic/EvidenceCorrelation";
import { RiskAnomalyPanel } from "@/components/forensic/RiskAnomalyPanel";
import { QuickActionsBar } from "@/components/forensic/QuickActionsBar";
import {
  FolderOpen, ShieldAlert, Brain, Database, ArrowUpRight,
  Stethoscope, Camera, AlertTriangle, BarChart3, ChevronRight,
  Heart, Thermometer, Droplet, Clock as ClockIcon, MapPin, ShieldCheck, Smartphone
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Forensic AI — Investigation Dashboard" },
      { name: "description", content: "AI-Powered Forensic Triage & Postmortem Intelligence System." },
    ],
  }),
});

const kpis = [
  { label: "Active Investigations", value: "24", delta: "+12% this week", icon: FolderOpen, color: "cyan" },
  { label: "High Risk Cases", value: "7", delta: "+16% this week", icon: ShieldAlert, color: "critical" },
  { label: "AI Triage Accuracy", value: "98.6%", delta: "+2.4% this week", icon: Brain, color: "violet" },
  { label: "Evidence Processed", value: "1,286", delta: "+18% this week", icon: Database, color: "magenta" },
] as const;

const timeline = [
  { time: "19:30", label: "Victim Last Seen", source: "CCTV - Entrance", icon: MapPin, tone: "cyan" },
  { time: "20:15", label: "Suspect Entered", source: "CCTV - Lobby", icon: ShieldAlert, tone: "violet" },
  { time: "20:47", label: "Phone Activity", source: "Mobile Metadata", icon: Smartphone, tone: "cyan" },
  { time: "21:05", label: "Possible Incident", source: "Movement Anomaly", icon: AlertTriangle, tone: "warning" },
  { time: "21:42", label: "Victim Unresponsive", source: "Medical Estimate", icon: Heart, tone: "critical" },
  { time: "22:10", label: "Body Discovered", source: "Crime Scene", icon: ShieldCheck, tone: "magenta" },
];

const risks = [
  { name: "Injury Patterns", level: "High", color: "critical" },
  { name: "Timeline Conflicts", level: "High", color: "critical" },
  { name: "Digital Anomalies", level: "Medium", color: "warning" },
  { name: "Environmental Mismatch", level: "Medium", color: "warning" },
  { name: "Behavioral Indicators", level: "High", color: "critical" },
];

const alerts = [
  { title: "Timeline Conflict Detected", case: "FRS-2024-0891", t: "2m ago", icon: AlertTriangle, color: "critical" },
  { title: "Digital Anomaly Detected", case: "FRS-2024-0890", t: "15m ago", icon: ShieldAlert, color: "warning" },
  { title: "CCTV Gap Detected", case: "FRS-2024-0889", t: "32m ago", icon: Camera, color: "cyan" },
];

const modules = [
  { title: "Autopsy Analysis", desc: "AI analysis of autopsy reports and medical findings", icon: Stethoscope, to: "/autopsy", glow: "violet" },
  { title: "Digital Evidence", desc: "Correlate CCTV, mobile and digital metadata", icon: Camera, to: "/evidence", glow: "cyan" },
  { title: "Anomaly Detection", desc: "Detect suspicious patterns and anomalies", icon: AlertTriangle, to: "/anomalies", glow: "magenta" },
  { title: "Case Insights", desc: "AI-generated insights and recommendations", icon: BarChart3, to: "/intelligence", glow: "violet" },
];

const sources = [
  { label: "CCTV Footage", pct: 42, color: "var(--neon-cyan)" },
  { label: "Mobile Metadata", pct: 28, color: "var(--neon-violet)" },
  { label: "Autopsy Reports", pct: 15, color: "var(--status-warning)" },
  { label: "Environmental Data", pct: 10, color: "var(--neon-magenta)" },
  { label: "Other Sources", pct: 5, color: "var(--status-critical)" },
];

function tonePill(c: string) {
  if (c === "critical") return "bg-critical/20 text-critical ring-1 ring-critical/40";
  if (c === "warning") return "bg-warning/20 text-warning ring-1 ring-warning/40";
  if (c === "violet") return "bg-violet/20 text-violet ring-1 ring-violet/40";
  if (c === "magenta") return "bg-magenta/20 text-magenta ring-1 ring-magenta/40";
  return "bg-cyan/20 text-cyan ring-1 ring-cyan/40";
}

function Index() {
  return (
    <DashboardLayout>
      <QuickActionsBar />

      {/* KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map(({ label, value, delta, icon: Icon, color }) => (
          <div key={label} className="glass-card neon-border rounded-2xl p-5 relative overflow-hidden transition-smooth hover:-translate-y-0.5">
            <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-30 blur-3xl animate-pulse-glow"
                 style={{ background: color === "critical" ? "var(--status-critical)" : color === "violet" ? "var(--neon-violet)" : color === "magenta" ? "var(--neon-magenta)" : "var(--neon-cyan)" }} />
            <div className="flex items-start justify-between relative">
              <div className={`h-12 w-12 rounded-xl grid place-items-center ${tonePill(color)}`}>
                <Icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-4 text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 text-3xl font-bold tracking-tight">{value}</div>
            <div className="mt-2 text-xs text-safe">↑ {delta}</div>
          </div>
        ))}
      </section>

      {/* Timeline + Risk */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-6 xl:col-span-2 relative overflow-hidden">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-bold">Case Timeline Reconstruction</h2>
              <p className="text-xs text-muted-foreground">AI-correlated timeline of events</p>
            </div>
            <div className="glass rounded-lg px-3 py-2 text-xs flex items-center gap-2">
              Case ID: <span className="text-cyan font-mono">FRS-2024-0891</span>
              <ChevronRight className="h-3 w-3" />
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-8 relative">
            <div className="absolute left-0 right-0 top-6 h-px bg-rgb opacity-50" />
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 relative">
              {timeline.map((t) => (
                <div key={t.time} className="flex flex-col items-center text-center">
                  <div className={`h-12 w-12 rounded-full glass grid place-items-center ${tonePill(t.tone)} relative z-10`}>
                    <t.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 text-sm font-semibold font-mono">{t.time}</div>
                  <div className="text-[11px] mt-0.5 leading-tight">{t.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{t.source}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini chart */}
          <svg viewBox="0 0 600 120" className="w-full h-28 mt-6">
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0%" stopColor="var(--neon-cyan)" />
                <stop offset="50%" stopColor="var(--neon-violet)" />
                <stop offset="100%" stopColor="var(--neon-magenta)" />
              </linearGradient>
              <linearGradient id="g1f" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-violet)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--neon-violet)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,80 C60,40 100,90 160,60 C220,30 260,80 320,50 C380,20 420,90 480,55 C540,25 580,70 600,50 L600,120 L0,120 Z" fill="url(#g1f)" />
            <path d="M0,80 C60,40 100,90 160,60 C220,30 260,80 320,50 C380,20 420,90 480,55 C540,25 580,70 600,50" fill="none" stroke="url(#g1)" strokeWidth="2" />
          </svg>

          {/* Bottom info cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-cyan/20 text-cyan grid place-items-center">
                  <ClockIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Estimated Time of Death</div>
                  <div className="text-lg font-bold font-mono">20:45 – 21:15</div>
                  <div className="text-[11px] text-safe">Confidence: 92.4%</div>
                </div>
              </div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-xs text-muted-foreground mb-2">Environmental Conditions</div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { l: "Room Temp", v: "31.2°C", I: Thermometer },
                  { l: "Humidity", v: "62%", I: Droplet },
                  { l: "Body Temp", v: "28.1°C", I: Heart },
                  { l: "Rigor Mortis", v: "Partial", I: ClockIcon },
                ].map(({ l, v }) => (
                  <div key={l} className="rounded-lg p-2 bg-glass">
                    <div className="text-[10px] text-muted-foreground">{l}</div>
                    <div className="text-xs font-bold mt-1">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Risk + Alerts */}
        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">AI Risk Assessment</h3>
              <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-critical/20 text-critical">High Risk</span>
            </div>
            <div className="mt-4 flex items-center gap-5">
              <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 120 120" className="-rotate-90">
                  <defs>
                    <linearGradient id="risk" x1="0" x2="1">
                      <stop offset="0%" stopColor="var(--neon-magenta)" />
                      <stop offset="100%" stopColor="var(--status-critical)" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r="50" stroke="var(--glass-border)" strokeWidth="10" fill="none" />
                  <circle cx="60" cy="60" r="50" stroke="url(#risk)" strokeWidth="10" fill="none"
                    strokeDasharray={`${2 * Math.PI * 50 * 0.87} ${2 * Math.PI * 50}`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="text-2xl font-bold">87%</div>
                    <div className="text-[10px] text-muted-foreground">Risk Score</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="text-xs text-muted-foreground mb-1">Risk Factors</div>
                {risks.map((r) => (
                  <div key={r.name} className="flex items-center justify-between text-xs">
                    <span>{r.name}</span>
                    <span className={`px-2 py-0.5 rounded-md ${tonePill(r.color)}`}>{r.level}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 glass rounded-lg p-3 text-xs flex items-center gap-2 text-critical">
              <AlertTriangle className="h-4 w-4" />
              Recommendation: Immediate investigation priority
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Recent AI Alerts</h3>
              <button className="text-xs text-cyan">View All</button>
            </div>
            <div className="mt-3 space-y-2">
              {alerts.map((a) => (
                <div key={a.title} className="glass rounded-xl p-3 flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-lg grid place-items-center ${tonePill(a.color)}`}>
                    <a.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{a.title}</div>
                    <div className="text-[11px] text-muted-foreground font-mono">Case {a.case}</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground">{a.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules + Evidence sources */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 xl:col-span-2">
          {modules.map((m) => (
            <a key={m.title} href={m.to}
              className="glass-card neon-border rounded-2xl p-5 group transition-smooth hover:-translate-y-1 relative overflow-hidden">
              <div className={`absolute -bottom-12 -right-12 h-32 w-32 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-smooth`}
                   style={{ background: m.glow === "cyan" ? "var(--neon-cyan)" : m.glow === "magenta" ? "var(--neon-magenta)" : "var(--neon-violet)" }} />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl glass grid place-items-center text-cyan">
                  <m.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">{m.title}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{m.desc}</div>
                <div className="mt-4 h-8 w-8 rounded-lg bg-primary-gradient grid place-items-center text-background">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Evidence sources */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Evidence Sources</h3>
            <select className="bg-glass text-xs rounded-lg px-2 py-1 border border-glass-border">
              <option>This Week</option>
            </select>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-32 w-32 shrink-0">
              <svg viewBox="0 0 120 120" className="-rotate-90">
                {(() => {
                  let acc = 0;
                  const r = 50, c = 2 * Math.PI * r;
                  return sources.map((s) => {
                    const dash = (s.pct / 100) * c;
                    const el = (
                      <circle key={s.label} cx="60" cy="60" r={r} fill="none" stroke={s.color}
                        strokeWidth="14" strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={-acc} />
                    );
                    acc += dash;
                    return el;
                  });
                })()}
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-xl font-bold">1,286</div>
                  <div className="text-[10px] text-muted-foreground">Total</div>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-1.5">
              {sources.map((s) => (
                <div key={s.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.label}
                  </div>
                  <span className="font-mono text-muted-foreground">{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Time-of-Death Estimation + Evidence Correlation */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <TODEstimation />
        <EvidenceCorrelation />
      </section>

      {/* Case Risk Scoring & Anomaly Detection */}
      <RiskAnomalyPanel />
    </DashboardLayout>
  );
}
