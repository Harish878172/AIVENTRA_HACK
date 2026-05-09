import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Network, Brain, Sparkles } from "lucide-react";

export const Route = createFileRoute("/intelligence")({
  component: IntelPage,
  head: () => ({ meta: [{ title: "Case Intelligence — Forensic AI" }, { name: "description", content: "Explainable AI reasoning over case relationships." }] }),
});

const nodes = [
  { id: "Victim", x: 400, y: 200, c: "var(--neon-cyan)", r: 32 },
  { id: "Suspect A", x: 160, y: 100, c: "var(--status-critical)", r: 28 },
  { id: "Suspect B", x: 160, y: 320, c: "var(--status-warning)", r: 24 },
  { id: "Witness 1", x: 100, y: 220, c: "var(--status-safe)", r: 20 },
  { id: "CCTV-01", x: 660, y: 90, c: "var(--neon-violet)", r: 22 },
  { id: "CCTV-02", x: 700, y: 220, c: "var(--neon-violet)", r: 22 },
  { id: "Phone Log", x: 620, y: 340, c: "var(--neon-magenta)", r: 22 },
  { id: "Autopsy", x: 420, y: 360, c: "var(--neon-magenta)", r: 24 },
  { id: "Bank Tx", x: 380, y: 60, c: "var(--neon-cyan)", r: 20 },
];

const links: [string,string,number][] = [
  ["Victim","Suspect A", 0.9], ["Victim","Suspect B", 0.4],
  ["Victim","Witness 1", 0.6], ["Victim","CCTV-01", 0.7],
  ["Victim","CCTV-02", 0.7], ["Victim","Phone Log", 0.85],
  ["Victim","Autopsy", 1], ["Victim","Bank Tx", 0.5],
  ["Suspect A","Phone Log", 0.95], ["Suspect A","CCTV-02", 0.8],
];

function IntelPage() {
  const find = (id: string) => nodes.find(n => n.id === id)!;
  return (
    <DashboardLayout title="Case Intelligence" subtitle="Explainable AI relationship reasoning">
      <section className="glass-card neon-border rounded-2xl p-6">
        <div className="flex items-center gap-2"><Network className="h-5 w-5 text-violet"/><h3 className="font-bold">Linked Evidence Network</h3></div>
        <div className="mt-4 aspect-[16/9] glass rounded-xl overflow-hidden">
          <svg viewBox="0 0 800 420" className="w-full h-full">
            {links.map(([a,b,w],i)=>{
              const n1=find(a), n2=find(b);
              return <line key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="var(--neon-cyan)" strokeOpacity={w*0.5} strokeWidth={w*2}/>;
            })}
            {nodes.map(n=>(
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={n.r+8} fill={n.c} fillOpacity="0.15"/>
                <circle cx={n.x} cy={n.y} r={n.r} fill="var(--card)" stroke={n.c} strokeWidth="2"/>
                <text x={n.x} y={n.y+4} textAnchor="middle" fill="var(--color-foreground)" fontSize="11" fontWeight="600">{n.id}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-bold flex items-center gap-2"><Brain className="h-5 w-5 text-violet"/>Forensic Reasoning</h3>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              "Victim's last verified location matches Suspect A's phone ping within 40m.",
              "Autopsy confirms peri-mortem injuries inflicted within death window.",
              "CCTV-02 catches Suspect A leaving the scene at 21:21 — outside their stated timeline.",
              "Bank transaction at 18:42 establishes victim's pre-incident location.",
              "Witness 1 corroborates Suspect B's alibi — eliminating from primary chain.",
            ].map((s,i)=>(
              <li key={s} className="glass rounded-xl p-3 flex gap-3">
                <span className="h-6 w-6 rounded-full bg-primary-gradient text-background text-xs grid place-items-center font-bold shrink-0">{i+1}</span>
                <span className="text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="glass-card neon-border rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-rgb opacity-30 blur-3xl animate-pulse-glow"/>
          <h3 className="font-bold flex items-center gap-2 relative"><Sparkles className="h-5 w-5 text-cyan"/>Explainable AI Verdict</h3>
          <div className="mt-4 glass rounded-xl p-5 relative">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Primary Lead</div>
            <div className="mt-1 text-2xl font-bold text-gradient">Suspect A — 91.7% likelihood</div>
            <div className="mt-3 text-xs text-muted-foreground leading-relaxed">
              The model weighs 14 corroborating signals (CCTV: 4, mobile: 3, autopsy: 4, witness: 1, transactional: 2)
              against 2 mitigating signals. Decision boundary clears the 0.85 threshold required for prosecutorial review.
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[{l:"Signals",v:"14"},{l:"Conflicts",v:"2"},{l:"Confidence",v:"91.7%"}].map(s=>(
              <div key={s.l} className="glass rounded-lg p-3">
                <div className="text-[10px] text-muted-foreground">{s.l}</div>
                <div className="text-sm font-bold mt-0.5">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
