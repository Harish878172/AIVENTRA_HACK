import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/DashboardLayout";
import { TiltCard } from "@/components/fx/TiltCard";
import { motion } from "framer-motion";
import { Bot, Sparkles, Languages, Send, Lightbulb, Camera, Smartphone, Stethoscope } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/assistant")({
  component: AssistantPage,
  head: () => ({ meta: [{ title: "AI Investigation Assistant — Forensic AI" }] }),
});

const recommendations = [
  { p: "Critical", t: "Pull neighboring CCTV feeds (Cam 7, 12) for 20:45–21:15", I: Camera, c: "critical" },
  { p: "High", t: "Re-evaluate TOD with corrected humidity model (62%)", I: Stethoscope, c: "magenta" },
  { p: "High", t: "Subpoena tower-dump for cell ID 14821 between 20:30–22:00", I: Smartphone, c: "violet" },
  { p: "Medium", t: "Cross-verify witness statement against access log gap", I: Lightbulb, c: "cyan" },
];

const langs = ["English", "தமிழ் Tamil", "हिन्दी Hindi", "తెలుగు Telugu"];

function AssistantPage() {
  const [lang, setLang] = useState(langs[0]);
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([
    { role: "ai", text: "Aether online. Multilingual forensic NLP active. How can I assist with case FRS-2024-0891?" },
  ]);

  const send = (t: string) => {
    if (!t.trim()) return;
    setChat((c) => [
      ...c,
      { role: "user", text: t },
      { role: "ai", text: "Cross-referencing 7 evidence streams… Detected probable strangulation pattern (cervical trauma + petechial hemorrhage + cyanosis). Recommend retrieving Cam 7 footage and re-running TOD with humidity correction." },
    ]);
    setInput("");
  };

  return (
    <DashboardLayout title={<>AI <span className="text-gradient">Investigation Assistant</span></>} subtitle="Recommendation engine + multilingual forensic chatbot">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Chat */}
        <TiltCard intensity={3} className="glass-card neon-border rounded-2xl p-5 lg:col-span-2 flex flex-col h-[560px]">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-rgb grid place-items-center text-background glow-violet"><Bot className="h-5 w-5" /></div>
              <div>
                <div className="font-semibold flex items-center gap-2">Aether <span className="h-1.5 w-1.5 rounded-full bg-safe animate-pulse" /></div>
                <div className="text-[11px] text-muted-foreground">Forensic NLP Engine v4.2</div>
              </div>
            </div>
            <div className="glass rounded-xl px-3 py-2 flex items-center gap-2 text-xs">
              <Languages className="h-3.5 w-3.5 text-cyan" />
              <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent outline-none cursor-pointer">
                {langs.map((l) => <option key={l} className="bg-card">{l}</option>)}
              </select>
            </div>
          </div>

          <div className="flex-1 mt-4 overflow-y-auto scrollbar-thin space-y-3 pr-2">
            {chat.map((m, i) => (
              <motion.div
                key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className={`max-w-[85%] rounded-2xl p-3 text-sm ${m.role === "ai" ? "glass" : "bg-rgb text-background ml-auto"}`}
              >
                {m.text}
              </motion.div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Why is this case suspicious?", "Explain the contradiction", "Suggest next steps"].map((s) => (
              <button key={s} onClick={() => send(s)} className="text-[11px] glass rounded-full px-3 py-1.5 hover:text-cyan active:scale-95 transition-smooth">{s}</button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="glass rounded-xl mt-3 p-2 flex items-center gap-2 neon-border">
            <Sparkles className="h-4 w-4 text-cyan ml-1" />
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Ask in ${lang}…`} className="flex-1 bg-transparent outline-none text-sm" />
            <button className="h-9 px-4 rounded-lg bg-primary-gradient text-background font-semibold flex items-center gap-2 active:scale-95 transition-smooth">
              <Send className="h-4 w-4" /> Send
            </button>
          </form>
        </TiltCard>

        {/* Recommendations */}
        <TiltCard intensity={4} className="glass-card neon-border rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-4 w-4 text-cyan" />
            <h3 className="font-bold">Action Queue</h3>
          </div>
          <div className="space-y-3">
            {recommendations.map((r, i) => (
              <motion.div
                key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-3 flex items-start gap-3 hover:translate-x-1 transition-smooth"
              >
                <div className={`h-9 w-9 rounded-lg grid place-items-center bg-${r.c}/20 text-${r.c}`}>
                  <r.I className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-[10px] tracking-widest text-${r.c}`}>{r.p.toUpperCase()}</div>
                  <div className="text-xs mt-0.5">{r.t}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </TiltCard>
      </div>
    </DashboardLayout>
  );
}
