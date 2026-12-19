"use client";

import { useMemo, useState } from "react";
import { CURRICULUM, type Concept, type Corpus, type Level } from "@/lib/curriculum";
import { MaterialIcon } from "./MaterialIcon";


/** Couleurs et icônes par techno — sert aux séparateurs et accents. */
const CORPUS_META: Record<Corpus, { label: string; color: string; icon: string }> = {
  dart: { label: "Dart", color: "text-[#54C5F8]", icon: "code" },
  flutter: { label: "Flutter", color: "text-[#54C5F8]", icon: "smartphone" },
  react: { label: "React", color: "text-[#61DAFB]", icon: "code" },
  react_native: { label: "React Native", color: "text-[#61DAFB]", icon: "smartphone" },
  expo: { label: "Expo", color: "text-[#CBD5E1]", icon: "phone_iphone" },
  web_fundamentals: { label: "Fondamentaux du web", color: "text-[#38BDF8]", icon: "school" },
  web_glossary: { label: "Glossaire du web", color: "text-[#38BDF8]", icon: "dictionary" },
  http: { label: "HTTP", color: "text-[#38BDF8]", icon: "http" },
  web_beginners: { label: "Ateliers Microsoft", color: "text-[#38BDF8]", icon: "code" },
  web_security: { label: "Sécurité web", color: "text-[#38BDF8]", icon: "shield" },

  python:         { label: "Python",         color: "text-[#FFD43B]", icon: "terminal" },
  fastapi:        { label: "FastAPI",        color: "text-[#009688]", icon: "bolt" },
  pydantic:       { label: "Pydantic",       color: "text-[#E92063]", icon: "schema" },
  nextjs:         { label: "Next.js",        color: "text-on-surface", icon: "web" },
  typescript:     { label: "TypeScript",     color: "text-[#3178C6]", icon: "code" },
  tailwind:       { label: "Tailwind CSS",   color: "text-[#06B6D4]", icon: "format_paint" },
  self:           { label: "Self (mon code)",color: "text-primary-fixed-dim", icon: "folder_special" },
  pytest:         { label: "pytest",         color: "text-[#0A9EDC]", icon: "bug_report" },
  httpx:          { label: "httpx",          color: "text-[#6BC04B]", icon: "http" },
  sqlalchemy:     { label: "SQLAlchemy",     color: "text-[#D71F00]", icon: "database" },
  zod:            { label: "Zod",            color: "text-[#3B82C4]", icon: "verified" },
  tanstack_query: { label: "TanStack Query", color: "text-[#FF4154]", icon: "sync" },
  vitest:         { label: "Vitest",         color: "text-[#FCC72B]", icon: "science" },
  html:           { label: "HTML",           color: "text-[#E34F26]", icon: "html" },
  css:            { label: "CSS",            color: "text-[#1572B6]", icon: "css" },
  javascript:     { label: "JavaScript",     color: "text-[#F7DF1E]", icon: "javascript" },
  csharp:         { label: "C#",             color: "text-[#9B82E6]", icon: "code_blocks" },
  aspnet:         { label: "ASP.NET Core",   color: "text-[#A88FE6]", icon: "dns" },
  efcore:         { label: "EF Core",        color: "text-[#6FA9E6]", icon: "storage" },
  twelve_factor:  { label: "12 Factor App",  color: "text-[#79589F]", icon: "view_module" },
  docker:         { label: "Docker",         color: "text-[#2496ED]", icon: "deployed_code" },
  github_actions: { label: "GitHub Actions", color: "text-[#9E91F2]", icon: "play_circle" },
  numpy:          { label: "NumPy",          color: "text-[#4DABCF]", icon: "data_array" },
  pandas:         { label: "Pandas",         color: "text-[#E70488]", icon: "table_chart" },
  sklearn:        { label: "scikit-learn",   color: "text-[#F7931E]", icon: "model_training" },
  pytorch:        { label: "PyTorch",        color: "text-[#EE4C2C]", icon: "local_fire_department" },
  transformers:   { label: "Transformers",   color: "text-[#FFD21E]", icon: "smart_toy" },
};

type Props = {
  open: boolean;
  activeLevelNum: string | null;
  onPickConcept: (concept: Concept, level: Level) => void;
  /** Permet à la sidebar de se fermer (utilisé en mobile après pick / clic backdrop). */
  onClose?: () => void;
};

export function Sidebar({ open, activeLevelNum, onPickConcept, onClose }: Props) {
  const [filter, setFilter] = useState("");
  // Tout collapsed au démarrage — l'utilisateur ouvre les sections qu'il veut.
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  const filtered = useMemo(() => filterCurriculum(filter), [filter]);

  function toggle(num: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(num) ? next.delete(num) : next.add(num);
      return next;
    });
  }

  // Sur mobile, sélectionner un concept ferme la sidebar pour libérer l'écran.
  function pickAndMaybeClose(concept: Concept, level: Level) {
    onPickConcept(concept, level);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      onClose?.();
    }
  }

  return (
    <>
      {/* Backdrop mobile — ferme la sidebar au clic */}
      {open && onClose && (
        <button
          aria-label="Fermer le menu"
          onClick={onClose}
          className="fixed inset-0 z-35 bg-black/40 backdrop-blur-sm md:hidden"
        />
      )}
      <aside
        className={`fixed left-0 top-0 h-screen w-sidebar-width z-40 bg-surface-container-low/70 shell-deep backdrop-blur-xl backdrop-saturate-150 border-r border-on-surface/10 flex flex-col py-gutter transition-transform duration-200 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
      {/* En-tête de la sidebar */}
      <div className="px-6 mb-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
            <MaterialIcon name="terminal" filled className="text-on-primary-container" />
          </div>
          <div>
            <h2 className="text-[20px] leading-tight font-semibold text-primary">
              Curriculum
            </h2>
          </div>
        </div>
      </div>

      {/* Recherche */}
      <div className="px-4 mb-3">
        <div className="relative">
          <MaterialIcon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filtrer un concept..."
            className="w-full bg-surface-container-highest text-on-surface text-[14px] pl-9 pr-3 py-2 rounded-lg border border-transparent focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-1">
        {filtered.map((level, i) => {
          const isExpanded = expanded.has(level.num) || filter.length > 0;
          const isActive = activeLevelNum === level.num;
          const isFirstOfCorpus = i === 0 || filtered[i - 1].corpus !== level.corpus;
          const meta = CORPUS_META[level.corpus];

          return (
            <div key={level.num} className="space-y-1">
              {isFirstOfCorpus && (
                <div className="flex items-center gap-2 px-2 pt-4 pb-1 select-none">
                  <MaterialIcon name={meta.icon} className={`text-[14px] ${meta.color}`} filled />
                  <span className={`text-[11px] font-mono uppercase tracking-widest ${meta.color}`}>
                    {meta.label}
                  </span>
                  <div className="flex-1 h-px bg-outline-variant/40 ml-1" />
                </div>
              )}
              <button
                onClick={() => toggle(level.num)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${
                  isActive
                    ? "bg-primary-container text-on-primary-container border-l-4 border-primary"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
                }`}
              >
                <MaterialIcon name={level.icon} className="text-[20px] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-medium">{level.title}</div>
                  <div className="text-[11px] opacity-70 truncate font-mono uppercase tracking-wider">
                    Niveau {level.num} · {level.concepts.length}
                  </div>
                </div>
                <MaterialIcon
                  name="chevron_right"
                  className={`text-[18px] shrink-0 transition-transform ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                />
              </button>

              {isExpanded && (
                <>
                  {level.sources && (
                    <div className="ml-6 px-3 py-2 text-[11px] text-on-surface-variant">
                    <p className="mb-1 font-medium">Sources officielles</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {level.sources.map((source) => (
                          <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer"
                            className="text-primary underline underline-offset-2 hover:text-on-surface">
                            {source.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  <ul className="ml-3 pl-3 relative space-y-0.5 [&::before]:content-[''] [&::before]:absolute [&::before]:left-0 [&::before]:top-0 [&::before]:bottom-2 [&::before]:w-px [&::before]:bg-gradient-to-b [&::before]:from-accent/40 [&::before]:via-action/30 [&::before]:to-transparent">
                    {level.concepts.map((c, idx) => {
                      const realIdx =
                        CURRICULUM.find((l) => l.num === level.num)?.concepts.indexOf(c) ?? idx;
                      return (
                        <li key={`${level.num}.${realIdx}`}>
                          <button
                            onClick={() => pickAndMaybeClose(c, level)}
                            className="w-full text-left px-3 py-1.5 rounded-md text-[13px] text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors group"
                            title={c.en}
                          >
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono text-[10px] text-primary opacity-80 shrink-0">
                                {level.num}.{realIdx + 1}
                              </span>
                              <span className="truncate group-hover:text-on-surface">
                                {c.fr}
                              </span>
                            </div>
                            <div className="text-[11px] text-on-surface-variant/60 ml-7 truncate">
                              {c.obj}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="px-3 py-6 text-center text-[13px] text-on-surface-variant">
            Aucun concept ne correspond à ce filtre.
          </div>
        )}
      </nav>
    </aside>
    </>
  );
}

function filterCurriculum(filter: string): Level[] {
  const f = filter.toLowerCase().trim();
  if (!f) return CURRICULUM;

  return CURRICULUM.map((level) => {
    const concepts = level.concepts.filter(
      (c) =>
        c.fr.toLowerCase().includes(f) ||
        c.obj.toLowerCase().includes(f) ||
        c.en.toLowerCase().includes(f),
    );
    return { ...level, concepts };
  }).filter((l) => l.concepts.length > 0);
}
