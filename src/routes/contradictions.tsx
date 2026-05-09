import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { TiltCard } from "@/components/fx/TiltCard";
import { motion } from "framer-motion";
import { GitCompareArrows, AlertTriangle, Clock, Camera, Stethoscope, Smartphone } from "lucide-react";

export const Route = createFileRoute("/contradictions")({
  component: ContradictionsPage,
  head: () => ({ meta: [{ title: "Contradiction Intelligence — Forensic AI" }] }),
});

const conflicts = [
  {
    id: "C-01", severity: "Critical",
    title: "Time-of-Death vs CCTV Visibility",
    a: { src: "Autopsy Report", icon: Stethoscope, time: "20:00", claim: "Estimated time of death: ~20:00" },
    b: { src: "CCTV - Lobby Cam 4", icon: Camera, time: "21:03", claim: "Victim observed walking, alive" },
    delta: "+1h 03m", confidence: 96,
  },
  {
    id: "C-02", severity: "High",
    title: "Phone Activity vs Witness Statement",
    a: { src: "Mobile Metadata", icon: Smartphone, time: "20:47", claim: "Outgoing call recorded" },
    b: { src: "Witness Statement", icon: AlertTriangle, time: "20:30", claim: "Phone confiscated by suspect" },
    delta: "+17m", confidence: 88,
  },
  {
    id: "C-03", severity: "Medium",
    title: "Geolocation vs Door Access Log",
    a: { src: "GPS Ping", icon: Clock, time: "21:12", claim: "Device near east exit" },
    b: { src: "Access Log", icon: Camera, time: "21:12", claim: "No door event recorded" },
    delta: "Spatial", confidence: 74,
  },
];

function ContradictionsPage() {
  return (
    <DashboardLayout
      title={<>Evidence <span className="text-gradient">Contradiction Engine</span></>}
      subtitle="Cross-source AI conflict detection across all evidentiary streams"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {[
          { l: "Active Conflicts", v: "3", c: "critical" },
          { l: "Resolved Today", v: "11", c: "safe" },
          { l: "Confidence Avg", v: "86%", c: "cyan" },
        ].map((s) => (
          <TiltCard key={s.l} className="glass-card neon-border rounded-2xl p-5">
            <div className="text-xs text-muted-foreground">{s.l}</div>
            <div className={`text-3xl font-bold mt-1 ${s.c === "critical" ? "text-critical" : s.c === "safe" ? "text-safe" : "text-cyan"}`}>{s.v}</div>
          </TiltCard>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 mt-5">
        {conflicts.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <TiltCard intensity={4} className="glass-card neon-border rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -inset-px rounded-2xl pointer-events-none opacity-40 animate-pulse-glow"
                   style={{ background: "radial-gradient(60% 50% at 50% 0%, var(--status-critical), transparent 70%)" }} />
              <div className="relative flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-critical/20 text-critical grid place-items-center">
                    <GitCompareArrows className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] tracking-widest text-critical font-mono">{c.id} • {c.severity.toUpperCase()}</div>
                    <div className="font-semibold">{c.title}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-muted-foreground">Time Delta</div>
                  <div className="font-mono text-cyan font-bold">{c.delta}</div>
                </div>
              </div>

              <div className="relative mt-5 grid md:grid-cols-2 gap-4">
                {[c.a, c.b].map((side, idx) => (
                  <div key={idx} className="glass rounded-xl p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <side.icon className="h-3.5 w-3.5" /> {side.src}
                    </div>
                    <div className="mt-2 font-mono text-cyan">{side.time}</div>
                    <div className="text-sm mt-1">{side.claim}</div>
                  </div>
                ))}
              </div>

              <div className="relative mt-4 flex items-center justify-between gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-glass overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.confidence}%` }} transition={{ duration: 1.2, delay: 0.2 }}
                    className="h-full bg-rgb" />
                </div>
                <div className="text-xs font-mono text-muted-foreground">AI confidence {c.confidence}%</div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}
