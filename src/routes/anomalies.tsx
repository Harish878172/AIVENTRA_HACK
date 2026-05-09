import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AlertTriangle, Brain, Activity, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/anomalies")({
  component: AnomaliesPage,
  head: () => ({ meta: [{ title: "AI Anomaly Detection — Forensic AI" }, { name: "description", content: "Detect suspicious behaviors and abnormal evidence." }] }),
});

const anomalies = [
  { t: "Unusual movement pattern", d: "Suspect retraced path 3× within 8 minutes", s: 92, c: "critical" },
  { t: "Abnormal phone usage", d: "Airplane mode toggled at 20:55 for 22 minutes", s: 84, c: "warning" },
  { t: "CCTV blind-spot transition", d: "Subject crossed three blind spots non-linearly", s: 76, c: "warning" },
  { t: "Statement contradiction", d: "Witness times conflict with door logs", s: 88, c: "critical" },
  { t: "Body temperature mismatch", d: "Recorded 28.1°C inconsistent with reported time", s: 71, c: "warning" },
  { t: "Audio anomaly", d: "Background sound profile changes at 21:03", s: 64, c: "cyan" },
];

function AnomaliesPage() {
  return (
    <DashboardLayout title="AI Anomaly Detection" subtitle="Suspicious patterns scored across the investigation">
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { t:"Total Anomalies", v:"23", c:"cyan", I: Activity },
          { t:"Critical Conflicts", v:"6", c:"critical", I: AlertTriangle },
          { t:"AI Conflict Score", v:"81/100", c:"magenta", I: Brain },
        ].map(({t,v,c,I})=>(
          <div key={t} className="glass-card neon-border rounded-2xl p-5 flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl bg-${c}/20 text-${c} grid place-items-center`}><I className="h-5 w-5"/></div>
            <div>
              <div className="text-xs text-muted-foreground">{t}</div>
              <div className="text-2xl font-bold">{v}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-bold flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-critical"/>Suspicious Behavior</h3>
          <div className="mt-4 space-y-3">
            {anomalies.map((a)=>(
              <div key={a.t} className="glass rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">{a.t}</div>
                    <div className="text-[11px] text-muted-foreground">{a.d}</div>
                  </div>
                  <div className={`text-sm font-mono font-bold ${a.c==="critical"?"text-critical":a.c==="warning"?"text-warning":"text-cyan"}`}>{a.s}</div>
                </div>
                <div className="h-1.5 mt-3 bg-glass rounded-full overflow-hidden">
                  <div className="h-full bg-rgb" style={{ width: `${a.s}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-bold">Anomaly Heatmap</h3>
            <div className="mt-4 grid grid-cols-12 gap-1">
              {Array.from({length: 84}).map((_,i)=>{
                const v = Math.random();
                const bg = v>0.85?"var(--status-critical)":v>0.65?"var(--status-warning)":v>0.35?"var(--neon-violet)":"var(--glass-border)";
                return <div key={i} className="aspect-square rounded-sm transition-smooth hover:scale-110" style={{ background: bg, opacity: 0.4 + v*0.6 }}/>;
              })}
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground mt-2 font-mono">
              <span>18:00</span><span>20:00</span><span>22:00</span>
            </div>
          </div>

          <div className="glass-card neon-border rounded-2xl p-6">
            <h3 className="font-bold flex items-center gap-2"><Brain className="h-5 w-5 text-violet"/>AI Recommendations</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                "Re-interview Suspect A regarding 21:00–21:18 CCTV gap.",
                "Subpoena phone carrier logs for full tower ping history.",
                "Cross-reference audio anomaly with adjacent room cameras.",
                "Request second autopsy for body temperature reconciliation.",
              ].map((r)=>(
                <li key={r} className="flex gap-2"><span className="text-cyan">›</span><span className="text-muted-foreground">{r}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
