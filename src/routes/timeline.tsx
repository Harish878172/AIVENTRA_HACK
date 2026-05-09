import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Clock, ZoomIn, ZoomOut, AlertTriangle, User, ShieldAlert, Heart, MapPin } from "lucide-react";

export const Route = createFileRoute("/timeline")({
  component: TimelinePage,
  head: () => ({ meta: [{ title: "Investigation Timeline — Forensic AI" }, { name: "description", content: "Full event reconstruction timeline." }] }),
});

const events = [
  { t: "18:42", who: "Victim", l: "Coffee shop transaction", icon: User, c: "cyan", lane: 0 },
  { t: "19:30", who: "Victim", l: "Last seen on CCTV (Entrance)", icon: MapPin, c: "cyan", lane: 0 },
  { t: "20:15", who: "Suspect A", l: "Entered lobby", icon: ShieldAlert, c: "critical", lane: 1 },
  { t: "20:47", who: "Suspect A", l: "Phone tower ping at scene", icon: ShieldAlert, c: "critical", lane: 1 },
  { t: "20:45–21:15", who: "AI", l: "Estimated death window", icon: Heart, c: "magenta", lane: 2, wide: true },
  { t: "21:00", who: "System", l: "CCTV gap detected", icon: AlertTriangle, c: "warning", lane: 3 },
  { t: "21:42", who: "AI", l: "Victim unresponsive (medical estimate)", icon: Heart, c: "magenta", lane: 2 },
  { t: "22:10", who: "Witness", l: "Body discovered", icon: User, c: "safe", lane: 0 },
];

function TimelinePage() {
  return (
    <DashboardLayout title="Investigation Timeline" subtitle="Sci-fi reconstruction of every correlated event">
      <section className="glass-card rounded-2xl p-4 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-cyan"/> Window: <span className="font-mono">18:00 – 23:00</span></div>
        <div className="ml-auto flex gap-2">
          <button className="glass rounded-lg p-2 hover:glow-cyan transition-smooth"><ZoomOut className="h-4 w-4"/></button>
          <button className="glass rounded-lg p-2 hover:glow-cyan transition-smooth"><ZoomIn className="h-4 w-4"/></button>
          <button className="px-3 py-2 rounded-lg bg-primary-gradient text-background text-xs font-semibold">Export</button>
        </div>
      </section>

      <section className="glass-card neon-border rounded-2xl p-6 overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Lanes */}
          {["Victim Track","Suspect Track","AI Estimates","System Alerts"].map((lane, i) => (
            <div key={lane} className="relative h-24 border-b border-glass-border last:border-0">
              <div className="absolute left-0 top-2 text-[11px] uppercase tracking-wider text-muted-foreground">{lane}</div>
              <div className="absolute left-0 right-0 top-1/2 h-px bg-rgb opacity-30"/>
              {events.filter(e => e.lane === i).map((e, idx) => {
                const positions = [5, 18, 30, 42, 55, 60, 70, 88];
                const left = positions[events.indexOf(e)] ?? 50;
                return (
                  <div key={idx} className="absolute top-1/2 -translate-y-1/2 group" style={{ left: `${left}%` }}>
                    <div className={`relative h-12 ${e.wide?"w-40":"w-12"} rounded-xl glass border border-glass-border flex items-center gap-2 px-3 transition-smooth hover:scale-105 cursor-pointer`}>
                      <e.icon className={`h-4 w-4 ${e.c==="critical"?"text-critical":e.c==="warning"?"text-warning":e.c==="magenta"?"text-magenta":e.c==="safe"?"text-safe":"text-cyan"}`}/>
                      {e.wide && <span className="text-[10px] truncate">{e.l}</span>}
                    </div>
                    <div className="mt-1 text-[10px] font-mono text-center whitespace-nowrap">{e.t}</div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Time axis */}
          <div className="mt-3 flex justify-between text-[10px] text-muted-foreground font-mono">
            {["18:00","19:00","20:00","21:00","22:00","23:00"].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {[
          { t: "Confirmed Events", v: 18, c: "cyan" },
          { t: "Conflicting Signals", v: 4, c: "critical" },
          { t: "AI-Inferred Gaps", v: 3, c: "warning" },
        ].map((s) => (
          <div key={s.t} className="glass-card rounded-2xl p-6">
            <div className="text-xs text-muted-foreground">{s.t}</div>
            <div className={`mt-2 text-3xl font-bold ${s.c==="critical"?"text-critical":s.c==="warning"?"text-warning":"text-cyan"}`}>{s.v}</div>
          </div>
        ))}
      </section>
    </DashboardLayout>
  );
}
