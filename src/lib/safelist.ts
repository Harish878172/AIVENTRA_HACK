// Tailwind v4 safelist — these class names are referenced via dynamic
// string interpolation and must be present as literal strings so the
// JIT scanner generates them.
export const SAFELIST = [
  "bg-cyan/20", "text-cyan", "ring-cyan/40",
  "bg-violet/20", "text-violet", "ring-violet/40",
  "bg-magenta/20", "text-magenta", "ring-magenta/40",
  "bg-safe/20", "text-safe", "ring-safe/40",
  "bg-warning/20", "text-warning", "ring-warning/40",
  "bg-critical/20", "text-critical", "ring-critical/40",
  "bg-cyan", "bg-violet", "bg-magenta", "bg-safe", "bg-warning", "bg-critical",
];
