import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { TiltCard } from "@/components/fx/TiltCard";
import { motion } from "framer-motion";
import { MapPin, Navigation, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/geo")({
  component: GeoPage,
  head: () => ({ meta: [{ title: "Geolocation Intelligence — Forensic AI" }] }),
});

const victim = [
  { x: 80, y: 380, t: "18:42", l: "Residence" },
  { x: 220, y: 320, t: "19:30", l: "Bus Stop" },
  { x: 360, y: 250, t: "20:05", l: "Cafe" },
  { x: 480, y: 210, t: "20:38", l: "Last Seen" },
];
const suspect = [
  { x: 110, y: 460, t: "19:55", l: "Rented Car" },
  { x: 280, y: 380, t: "20:18", l: "Parking" },
  { x: 430, y: 260, t: "20:50", l: "Approach" },
  { x: 510, y: 220, t: "21:05", l: "Convergence" },
];
const evidence = [
  { x: 150, y: 350, k: "CCTV", c: "var(--neon-cyan)" },
  { x: 320, y: 280, k: "Phone Ping", c: "var(--neon-violet)" },
  { x: 470, y: 215, k: "Witness", c: "var(--status-warning)" },
  { x: 540, y: 230, k: "Anomaly", c: "var(--status-critical)" },
];

function path(pts: { x: number; y: number }[]) {
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
}

function GeoPage() {
  return (
    <DashboardLayout title={<>Geolocation <span className="text-gradient">Intelligence Map</span></>} subtitle="Spatial reconstruction & GPS anomaly visualization">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        <TiltCard intensity={3} className="glass-card neon-border rounded-2xl p-4 xl:col-span-3 overflow-hidden">
          <div className="relative rounded-xl overflow-hidden" style={{
            background:
              "radial-gradient(circle at 30% 20%, oklch(0.55 0.27 295 / 0.25), transparent 50%), radial-gradient(circle at 70% 80%, oklch(0.88 0.18 200 / 0.2), transparent 50%), oklch(0.16 0.04 265)",
          }}>
            {/* grid */}
            <svg viewBox="0 0 600 500" className="w-full h-[480px]">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0 L0 0 0 40" fill="none" stroke="oklch(0.88 0.18 200 / 0.12)" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="vp" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--neon-cyan)" />
                  <stop offset="100%" stopColor="var(--neon-magenta)" />
                </linearGradient>
                <linearGradient id="sp" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--status-critical)" />
                  <stop offset="100%" stopColor="var(--neon-violet)" />
                </linearGradient>
              </defs>
              <rect width="600" height="500" fill="url(#grid)" />

              {/* paths */}
              <motion.path d={path(victim)} fill="none" stroke="url(#vp)" strokeWidth="3" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }} />
              <motion.path d={path(suspect)} fill="none" stroke="url(#sp)" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, delay: 0.3 }} />

              {/* anomaly area */}
              <circle cx="510" cy="220" r="50" fill="var(--status-critical)" opacity="0.15">
                <animate attributeName="r" values="40;65;40" dur="3s" repeatCount="indefinite" />
              </circle>

              {/* evidence */}
              {evidence.map((e, i) => (
                <g key={i}>
                  <circle cx={e.x} cy={e.y} r="8" fill={e.c} opacity="0.9">
                    <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={e.x} cy={e.y} r="14" fill="none" stroke={e.c} strokeWidth="1" opacity="0.5" />
                  <text x={e.x + 16} y={e.y + 4} fontSize="10" fill="oklch(0.98 0.01 250)" className="font-mono">{e.k}</text>
                </g>
              ))}

              {/* victim points */}
              {victim.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="6" fill="var(--neon-cyan)" />
                  <text x={p.x - 8} y={p.y - 12} fontSize="9" fill="var(--neon-cyan)" className="font-mono">{p.t}</text>
                </g>
              ))}
              {/* suspect points */}
              {suspect.map((p, i) => (
                <g key={i}>
                  <rect x={p.x - 5} y={p.y - 5} width="10" height="10" fill="var(--status-critical)" transform={`rotate(45 ${p.x} ${p.y})`} />
                  <text x={p.x - 8} y={p.y + 18} fontSize="9" fill="var(--status-critical)" className="font-mono">{p.t}</text>
                </g>
              ))}

              {/* convergence pulse */}
              <circle cx="510" cy="220" r="20" fill="none" stroke="var(--status-critical)" strokeWidth="2">
                <animate attributeName="r" values="10;40;10" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0;1" dur="2.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
        </TiltCard>

        <div className="space-y-5">
          <TiltCard className="glass-card rounded-2xl p-5">
            <h3 className="font-bold flex items-center gap-2"><Navigation className="h-4 w-4 text-cyan" /> Legend</h3>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex items-center gap-2"><span className="h-2 w-6 rounded bg-cyan" /> Victim Route</div>
              <div className="flex items-center gap-2"><span className="h-2 w-6 rounded bg-critical" /> Suspect Route</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-violet" /> Evidence Marker</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-warning animate-pulse" /> Anomaly</div>
            </div>
          </TiltCard>

          <TiltCard className="glass-card neon-border rounded-2xl p-5">
            <h3 className="font-bold flex items-center gap-2 text-critical"><AlertTriangle className="h-4 w-4" /> Convergence Detected</h3>
            <p className="text-xs text-muted-foreground mt-2">Victim & suspect tracks intersect at <span className="text-cyan font-mono">21:05</span> — coordinates 12.9716°N, 77.5946°E.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center">
              <div className="glass rounded-lg p-2"><div className="text-[10px] text-muted-foreground">Distance</div><div className="text-sm font-bold font-mono">3.2 m</div></div>
              <div className="glass rounded-lg p-2"><div className="text-[10px] text-muted-foreground">Duration</div><div className="text-sm font-bold font-mono">42 s</div></div>
            </div>
          </TiltCard>

          <TiltCard className="glass-card rounded-2xl p-5">
            <h3 className="font-bold flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan" /> GPS Anomalies</h3>
            <div className="mt-3 space-y-2">
              {["Signal loss 20:55–21:03", "Spoofed coords detected", "Velocity spike 84 km/h (urban)"].map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="text-xs glass rounded-lg p-2 border-l-2 border-warning">{a}</motion.div>
              ))}
            </div>
          </TiltCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
