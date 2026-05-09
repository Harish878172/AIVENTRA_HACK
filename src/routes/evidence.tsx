import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Camera, Smartphone, MapPin, GitBranch, AlertTriangle, Activity } from "lucide-react";

export const Route = createFileRoute("/evidence")({
  component: EvidencePage,
  head: () => ({ meta: [{ title: "Digital Evidence — Forensic AI" }, { name: "description", content: "CCTV, mobile metadata, and geolocation correlation." }] }),
});

function EvidencePage() {
  return (
    <DashboardLayout title="Digital Evidence Correlation" subtitle="Cyber intelligence command center · timestamp synced">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { i: Camera, t: "CCTV Footage", d: "Drop video files or paste URL", c: "cyan" },
          { i: Smartphone, t: "Mobile Metadata", d: "Drop CDR / location export", c: "magenta" },
        ].map(({ i: Icon, t, d, c }) => (
          <div key={t} className="glass-card neon-border rounded-2xl p-6 text-center">
            <div className={`mx-auto h-14 w-14 rounded-2xl grid place-items-center bg-${c}/20 text-${c} animate-float`}>
              <Icon className="h-6 w-6" />
            </div>
            <div className="mt-3 font-semibold">{t}</div>
            <div className="text-xs text-muted-foreground">{d}</div>
            <button className="mt-4 px-4 py-2 rounded-xl glass text-xs font-semibold border border-glass-border hover:glow-cyan transition-smooth">Upload</button>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-6 lg:col-span-2 relative overflow-hidden">
          <div className="flex items-center gap-2"><MapPin className="h-5 w-5 text-cyan" /><h3 className="font-bold">Geolocation & Movement Heatmap</h3></div>
          <div className="mt-4 relative aspect-[16/9] rounded-xl overflow-hidden glass">
            {/* Stylized map */}
            <svg viewBox="0 0 600 320" className="absolute inset-0 w-full h-full">
              <defs>
                <radialGradient id="hot" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="var(--status-critical)" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="var(--status-critical)" stopOpacity="0"/>
                </radialGradient>
                <radialGradient id="warm" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="var(--neon-magenta)" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="var(--neon-magenta)" stopOpacity="0"/>
                </radialGradient>
              </defs>
              {Array.from({length: 12}).map((_,i)=>(
                <line key={i} x1="0" x2="600" y1={i*30} y2={i*30} stroke="var(--glass-border)" strokeWidth="0.5"/>
              ))}
              {Array.from({length: 20}).map((_,i)=>(
                <line key={i} y1="0" y2="320" x1={i*32} x2={i*32} stroke="var(--glass-border)" strokeWidth="0.5"/>
              ))}
              <path d="M50,260 C150,200 250,220 320,150 S500,80 560,60" fill="none" stroke="url(#g1)" strokeWidth="2.5" strokeDasharray="4 4"/>
              <circle cx="120" cy="240" r="80" fill="url(#warm)"/>
              <circle cx="380" cy="120" r="100" fill="url(#hot)"/>
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--neon-cyan)"/>
                  <stop offset="100%" stopColor="var(--neon-magenta)"/>
                </linearGradient>
              </defs>
              {[
                {x:50,y:260,l:"19:30 Last seen"},
                {x:200,y:220,l:"20:15 Suspect"},
                {x:320,y:150,l:"20:47 Phone ping"},
                {x:560,y:60,l:"22:10 Discovered"},
              ].map((p)=>(
                <g key={p.l}>
                  <circle cx={p.x} cy={p.y} r="6" fill="var(--neon-cyan)"/>
                  <circle cx={p.x} cy={p.y} r="12" fill="none" stroke="var(--neon-cyan)" strokeOpacity="0.5"/>
                  <text x={p.x+10} y={p.y-8} fill="var(--color-foreground)" fontSize="10" fontFamily="monospace">{p.l}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-critical" /><h3 className="font-bold">Contradictions Detected</h3></div>
          <div className="mt-4 space-y-3">
            {[
              { t: "CCTV gap 21:00–21:18", d: "Lobby camera offline during incident window", s: "Critical" },
              { t: "Phone ping vs. statement", d: "Suspect placed at scene, claims 5km away", s: "High" },
              { t: "Door log mismatch", d: "Badge entry without CCTV confirmation", s: "Medium" },
            ].map((c) => (
              <div key={c.t} className="glass rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{c.t}</div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md ${c.s==="Critical"?"bg-critical/20 text-critical":c.s==="High"?"bg-warning/20 text-warning":"bg-cyan/20 text-cyan"}`}>{c.s}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-2"><GitBranch className="h-5 w-5 text-violet" /><h3 className="font-bold">Evidence Relationship Graph</h3>
          <Activity className="h-4 w-4 text-cyan animate-pulse ml-auto" />
        </div>
        <div className="mt-4 relative aspect-[16/7] glass rounded-xl overflow-hidden">
          <svg viewBox="0 0 800 320" className="absolute inset-0 w-full h-full">
            {[
              ["Victim", 400, 160, "var(--neon-cyan)"],
              ["Suspect A", 150, 80, "var(--status-critical)"],
              ["Suspect B", 150, 240, "var(--status-warning)"],
              ["CCTV-01", 650, 60, "var(--neon-violet)"],
              ["CCTV-02", 700, 180, "var(--neon-violet)"],
              ["Phone", 600, 280, "var(--neon-magenta)"],
              ["Witness", 80, 160, "var(--status-safe)"],
            ].map(([l,x,y,c]: any) => (
              <g key={l}>
                <line x1="400" y1="160" x2={x} y2={y} stroke={c} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3"/>
                <circle cx={x} cy={y} r="22" fill="var(--card)" stroke={c} strokeWidth="2"/>
                <text x={x} y={y+4} textAnchor="middle" fill="var(--color-foreground)" fontSize="10">{l}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>
    </DashboardLayout>
  );
}
