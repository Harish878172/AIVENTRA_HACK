import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { FileText, Download, Sparkles } from "lucide-react";

export const Route = createFileRoute("/reports")({
  component: ReportsPage,
  head: () => ({ meta: [{ title: "Reports & Insights — Forensic AI" }, { name: "description", content: "Downloadable AI investigation reports." }] }),
});

const reports = [
  { id: "FRS-2024-0891", t: "Strangulation Investigation", d: "Apr 14, 2026", s: "High Risk", c: "critical" },
  { id: "FRS-2024-0890", t: "Suspicious Overdose", d: "Apr 12, 2026", s: "Pending", c: "warning" },
  { id: "FRS-2024-0889", t: "Vehicular Incident", d: "Apr 10, 2026", s: "Closed", c: "safe" },
  { id: "FRS-2024-0888", t: "Missing Person", d: "Apr 08, 2026", s: "Active", c: "cyan" },
];

function ReportsPage() {
  return (
    <DashboardLayout title="Reports & Insights" subtitle="AI-generated investigation summaries — exportable as PDF">
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass-card neon-border rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-bold">Available Reports</h3>
          <div className="mt-4 space-y-2">
            {reports.map((r)=>(
              <div key={r.id} className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary-gradient text-background grid place-items-center"><FileText className="h-5 w-5"/></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold">{r.t}</div>
                  <div className="text-[11px] text-muted-foreground font-mono">{r.id} · {r.d}</div>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-md ${r.c==="critical"?"bg-critical/20 text-critical":r.c==="warning"?"bg-warning/20 text-warning":r.c==="safe"?"bg-safe/20 text-safe":"bg-cyan/20 text-cyan"}`}>{r.s}</span>
                <button className="px-3 py-2 rounded-lg bg-primary-gradient text-background text-xs font-semibold flex items-center gap-1 hover:glow-magenta transition-smooth">
                  <Download className="h-3 w-3"/> PDF
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-rgb opacity-25 blur-3xl"/>
          <h3 className="font-bold relative flex items-center gap-2"><Sparkles className="h-5 w-5 text-cyan"/>Case Summary</h3>
          <div className="relative mt-4 space-y-3 text-sm">
            <div className="glass rounded-xl p-3">
              <div className="text-[10px] text-muted-foreground uppercase">Case</div>
              <div className="font-semibold mt-0.5">FRS-2024-0891</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-[10px] text-muted-foreground uppercase">Victim</div>
              <div className="font-semibold mt-0.5">J. Doe · 34 / M</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-[10px] text-muted-foreground uppercase">Cause of death</div>
              <div className="font-semibold mt-0.5 text-gradient">Asphyxiation</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-[10px] text-muted-foreground uppercase">Primary lead</div>
              <div className="font-semibold mt-0.5 text-critical">Suspect A · 91.7%</div>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-card rounded-2xl p-6">
        <h3 className="font-bold flex items-center gap-2"><Sparkles className="h-5 w-5 text-violet"/>AI Recommendations</h3>
        <div className="mt-4 grid md:grid-cols-3 gap-3 text-sm">
          {[
            "Issue arrest warrant for Suspect A pending DA review.",
            "Preserve all CCTV chain-of-custody for the 21:00 gap.",
            "Re-canvass witnesses within 200m of incident at 21:00.",
          ].map((s)=>(
            <div key={s} className="glass rounded-xl p-4 text-muted-foreground">{s}</div>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
