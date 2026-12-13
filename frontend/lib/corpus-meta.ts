/**
 * Métadonnées visuelles partagées pour chaque corpus.
 * Sert à la Sidebar, aux Sources, aux badges dans les réponses bot.
 */
import type { Corpus } from "./curriculum";

export type CorpusMeta = {
  /** Nom affiché dans l'UI (capitalisé proprement). */
  label: string;
  /** Couleur d'accent (utilisée pour les badges, icônes, séparateurs). */
  color: string;
  /** Couleur de fond pour les badges (avec opacité). */
  bgColor: string;
  /** Icône Material Symbols. */
  icon: string;
};

export const CORPUS_META: Record<Corpus | "unknown", CorpusMeta> = {
  dart: { label: "Dart", color: "text-[#54C5F8]", bgColor: "bg-[#54C5F8]/15 border-[#54C5F8]/30", icon: "code" },
  flutter: { label: "Flutter", color: "text-[#54C5F8]", bgColor: "bg-[#54C5F8]/15 border-[#54C5F8]/30", icon: "smartphone" },
  react: { label: "React", color: "text-[#61DAFB]", bgColor: "bg-[#61DAFB]/15 border-[#61DAFB]/30", icon: "code" },
  react_native: { label: "React Native", color: "text-[#61DAFB]", bgColor: "bg-[#61DAFB]/15 border-[#61DAFB]/30", icon: "smartphone" },
  expo: { label: "Expo", color: "text-[#CBD5E1]", bgColor: "bg-[#CBD5E1]/15 border-[#CBD5E1]/30", icon: "phone_iphone" },
  web_fundamentals: { label: "Fondamentaux du web", color: "text-[#38BDF8]", bgColor: "bg-[#38BDF8]/15 border-[#38BDF8]/30", icon: "school" },
  web_glossary: { label: "Glossaire du web", color: "text-[#38BDF8]", bgColor: "bg-[#38BDF8]/15 border-[#38BDF8]/30", icon: "dictionary" },
  http: { label: "HTTP", color: "text-[#38BDF8]", bgColor: "bg-[#38BDF8]/15 border-[#38BDF8]/30", icon: "http" },
  web_beginners: { label: "Ateliers Microsoft", color: "text-[#38BDF8]", bgColor: "bg-[#38BDF8]/15 border-[#38BDF8]/30", icon: "code" },
  web_security: { label: "Sécurité web", color: "text-[#38BDF8]", bgColor: "bg-[#38BDF8]/15 border-[#38BDF8]/30", icon: "shield" },

  python: {
    label: "Python",
    color: "text-[#FFD43B]",
    bgColor: "bg-[#FFD43B]/15 border-[#FFD43B]/30",
    icon: "terminal",
  },
  fastapi: {
    label: "FastAPI",
    color: "text-[#009688]",
    bgColor: "bg-[#009688]/15 border-[#009688]/40",
    icon: "bolt",
  },
  pydantic: {
    label: "Pydantic",
    color: "text-[#E92063]",
    bgColor: "bg-[#E92063]/15 border-[#E92063]/40",
    icon: "schema",
  },
  nextjs: {
    label: "Next.js",
    color: "text-on-surface",
    bgColor: "bg-on-surface/10 border-on-surface/30",
    icon: "web",
  },
  typescript: {
    label: "TypeScript",
    color: "text-[#3178C6]",
    bgColor: "bg-[#3178C6]/15 border-[#3178C6]/40",
    icon: "code",
  },
  tailwind: {
    label: "Tailwind",
    color: "text-[#06B6D4]",
    bgColor: "bg-[#06B6D4]/15 border-[#06B6D4]/40",
    icon: "format_paint",
  },
  self: {
    label: "Mon code",
    color: "text-[#A78BFA]",
    bgColor: "bg-[#A78BFA]/15 border-[#A78BFA]/40",
    icon: "folder_code",
  },
  // ============ Phase 7 — Écosystème ============
  pytest: {
    label: "Pytest",
    color: "text-[#0A9EDC]",
    bgColor: "bg-[#0A9EDC]/15 border-[#0A9EDC]/40",
    icon: "bug_report",
  },
  httpx: {
    label: "HTTPX",
    color: "text-[#5E81AC]",
    bgColor: "bg-[#5E81AC]/15 border-[#5E81AC]/40",
    icon: "send_and_archive",
  },
  sqlalchemy: {
    label: "SQLAlchemy",
    color: "text-[#D71F00]",
    bgColor: "bg-[#D71F00]/15 border-[#D71F00]/40",
    icon: "database",
  },
  zod: {
    label: "Zod",
    color: "text-[#274D7F]",
    bgColor: "bg-[#274D7F]/15 border-[#274D7F]/40",
    icon: "shield",
  },
  tanstack_query: {
    label: "TanStack Query",
    color: "text-[#FF4154]",
    bgColor: "bg-[#FF4154]/15 border-[#FF4154]/40",
    icon: "sync",
  },
  vitest: {
    label: "Vitest",
    color: "text-[#FCC72B]",
    bgColor: "bg-[#FCC72B]/15 border-[#FCC72B]/40",
    icon: "speed",
  },
  // ============ Phase 12 — Front-end MDN ============
  html: {
    label: "HTML",
    color: "text-[#E34F26]",
    bgColor: "bg-[#E34F26]/15 border-[#E34F26]/40",
    icon: "html",
  },
  css: {
    label: "CSS",
    color: "text-[#1572B6]",
    bgColor: "bg-[#1572B6]/15 border-[#1572B6]/40",
    icon: "css",
  },
  javascript: {
    label: "JavaScript",
    color: "text-[#F7DF1E]",
    bgColor: "bg-[#F7DF1E]/15 border-[#F7DF1E]/40",
    icon: "javascript",
  },
  // ============ Phase 13 — Écosystème .NET ============
  csharp: {
    label: "C#",
    color: "text-[#9B82E6]",  // violet #512BD4 éclairci pour lisibilité dark
    bgColor: "bg-[#512BD4]/15 border-[#512BD4]/40",
    icon: "code_blocks",
  },
  aspnet: {
    label: "ASP.NET Core",
    color: "text-[#A88FE6]",
    bgColor: "bg-[#5C2D91]/15 border-[#5C2D91]/40",
    icon: "dns",
  },
  efcore: {
    label: "EF Core",
    color: "text-[#6FA9E6]",
    bgColor: "bg-[#1F2D5A]/20 border-[#1F2D5A]/50",
    icon: "storage",
  },
  // ============ Phase 16 — Architecture + DevOps ============
  twelve_factor: {
    label: "12 Factor",
    color: "text-[#79589F]",  // violet Heroku adouci pour dark mode
    bgColor: "bg-[#79589F]/15 border-[#79589F]/40",
    icon: "view_module",
  },
  docker: {
    label: "Docker",
    color: "text-[#2496ED]",  // Docker blue officiel
    bgColor: "bg-[#2496ED]/15 border-[#2496ED]/40",
    icon: "deployed_code",
  },
  github_actions: {
    label: "GitHub Actions",
    color: "text-[#9E91F2]",  // violet GH Actions (#2088FF éclairci pour lisibilité)
    bgColor: "bg-[#2088FF]/15 border-[#2088FF]/40",
    icon: "play_circle",
  },
  // ============ Phase 17 — IA / Machine Learning ============
  numpy: {
    label: "NumPy",
    color: "text-[#4DABCF]",  // bleu clair NumPy officiel
    bgColor: "bg-[#4DABCF]/15 border-[#4DABCF]/40",
    icon: "data_array",
  },
  pandas: {
    label: "Pandas",
    color: "text-[#E70488]",  // rose Pandas (le violet #150458 est illisible en dark)
    bgColor: "bg-[#E70488]/15 border-[#E70488]/40",
    icon: "table_chart",
  },
  sklearn: {
    label: "scikit-learn",
    color: "text-[#F7931E]",  // orange scikit-learn officiel
    bgColor: "bg-[#F7931E]/15 border-[#F7931E]/40",
    icon: "model_training",
  },
  pytorch: {
    label: "PyTorch",
    color: "text-[#EE4C2C]",  // flamme PyTorch officielle
    bgColor: "bg-[#EE4C2C]/15 border-[#EE4C2C]/40",
    icon: "local_fire_department",
  },
  transformers: {
    label: "Transformers",
    color: "text-[#FFD21E]",  // jaune Hugging Face officiel
    bgColor: "bg-[#FFD21E]/15 border-[#FFD21E]/40",
    icon: "smart_toy",
  },
  unknown: {
    label: "Inconnu",
    color: "text-on-surface-variant",
    bgColor: "bg-surface-container-highest border-outline-variant",
    icon: "help",
  },
};

/** Récupère la meta d'un corpus, avec fallback safe. */
export function metaForCorpus(corpus: string): CorpusMeta {
  return CORPUS_META[corpus as Corpus] ?? CORPUS_META.unknown;
}
