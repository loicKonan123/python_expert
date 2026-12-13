"use client";

import { useState } from "react";
import { LearningIcon, type LearningIconName } from "./LearningIcon";

/**
 * Icône de techno avec SVG officiel via simpleicons.org CDN.
 *
 * Slugs custom pour certaines technos qui n'ont pas de marque distincte
 * sur simpleicons (ex: pytest → on retombe sur un emoji / mat icon).
 *
 * Format d'URL : https://cdn.simpleicons.org/<slug>/<hex-color>
 */

type TechKey =
  | "dart" | "flutter" | "react" | "react_native" | "expo"
  | "web_fundamentals" | "web_glossary" | "http" | "web_beginners" | "web_security"
  | "python" | "fastapi" | "pydantic" | "sqlalchemy" | "httpx" | "pytest"
  | "nextjs" | "typescript" | "tailwind" | "zod" | "tanstack_query" | "vitest"
  | "html" | "css" | "javascript"
  | "csharp" | "aspnet" | "efcore"
  | "twelve_factor" | "docker" | "github_actions"
  | "numpy" | "pandas" | "sklearn" | "pytorch" | "transformers";

const SLUG: Record<TechKey, { slug: string; color: string } | { fallback: string; color: string }> = {
  dart: { slug: "dart", color: "54C5F8" },
  flutter: { slug: "flutter", color: "54C5F8" },
  react: { slug: "react", color: "61DAFB" },
  react_native: { slug: "react", color: "61DAFB" },
  expo: { slug: "expo", color: "CBD5E1" },
  web_fundamentals: { fallback: "school", color: "38BDF8" },
  web_glossary: { fallback: "dictionary", color: "38BDF8" },
  http: { fallback: "http", color: "38BDF8" },
  web_beginners: { fallback: "code", color: "38BDF8" },
  web_security: { fallback: "shield", color: "38BDF8" },
  python:         { slug: "python",        color: "FFD43B" },
  fastapi:        { slug: "fastapi",       color: "009688" },
  pydantic:       { slug: "pydantic",      color: "E92063" },
  sqlalchemy:     { slug: "sqlalchemy",    color: "D71F00" },
  httpx:          { fallback: "send",      color: "5E81AC" },
  pytest:         { slug: "pytest",        color: "0A9EDC" },
  nextjs:         { slug: "nextdotjs",     color: "FFFFFF" },
  typescript:     { slug: "typescript",    color: "3178C6" },
  tailwind:       { slug: "tailwindcss",   color: "06B6D4" },
  zod:            { slug: "zod",           color: "3B82C4" },
  tanstack_query: { slug: "reactquery",    color: "FF4154" },
  vitest:         { slug: "vitest",        color: "FCC72B" },
  html:           { slug: "html5",         color: "E34F26" },
  css:            { slug: "css",           color: "1572B6" },
  javascript:     { slug: "javascript",    color: "F7DF1E" },
  csharp:         { slug: "csharp",        color: "9B82E6" },
  aspnet:         { slug: "dotnet",        color: "A88FE6" },
  efcore:         { slug: "dotnet",        color: "6FA9E6" },
  twelve_factor:  { fallback: "view_module", color: "79589F" },
  docker:         { slug: "docker",        color: "2496ED" },
  github_actions: { slug: "githubactions", color: "9E91F2" },
  numpy:          { slug: "numpy",         color: "4DABCF" },
  pandas:         { slug: "pandas",        color: "E70488" },
  sklearn:        { slug: "scikitlearn",   color: "F7931E" },
  pytorch:        { slug: "pytorch",       color: "EE4C2C" },
  transformers:   { slug: "huggingface",   color: "FFD21E" },
};

type Props = {
  tech: TechKey;
  size?: number;
  className?: string;
};

const LOCAL_ICONS: Partial<Record<TechKey, LearningIconName>> = {
  web_fundamentals: "globe", web_glossary: "book", http: "network",
  web_beginners: "workshop", web_security: "shield", httpx: "network", twelve_factor: "architecture",
};

export function TechIcon({ tech, size = 24, className = "" }: Props) {
  const [failedIcon, setFailedIcon] = useState<TechKey | null>(null);
  const entry = SLUG[tech];
  if (!entry) return null;

  const localIcon = LOCAL_ICONS[tech];
  if (localIcon || failedIcon === tech || !("slug" in entry)) {
    return <span className={`inline-flex shrink-0 ${className}`} style={{ color: `#${entry.color}` }}>
      <LearningIcon name={localIcon ?? "code"} size={size} />
    </span>;
  }

  if ("slug" in entry) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${entry.slug}/${entry.color}`}
        alt={TECH_LABELS[tech]}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailedIcon(tech)}
        className={className}
        style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))" }}
      />
    );
  }

  return null;
}

/** Mapping label affichable → clé technique. */
export const TECH_LABELS: Record<TechKey, string> = {
  dart: "Dart",
  flutter: "Flutter",
  react: "React",
  react_native: "React Native",
  expo: "Expo",
  web_fundamentals: "Fondamentaux MDN",
  web_glossary: "Glossaire MDN",
  http: "HTTP",
  web_beginners: "Ateliers Microsoft",
  web_security: "Sécurité OWASP",
  python: "Python 3.15",
  fastapi: "FastAPI",
  pydantic: "Pydantic v2",
  sqlalchemy: "SQLAlchemy",
  httpx: "httpx",
  pytest: "pytest",
  nextjs: "Next.js 16",
  typescript: "TypeScript 6",
  tailwind: "Tailwind v4",
  zod: "Zod",
  tanstack_query: "TanStack Query",
  vitest: "Vitest",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  csharp: "C#",
  aspnet: "ASP.NET Core",
  efcore: "EF Core",
  twelve_factor: "12 Factor App",
  docker: "Docker",
  github_actions: "GitHub Actions",
  numpy: "NumPy",
  pandas: "Pandas",
  sklearn: "scikit-learn",
  pytorch: "PyTorch",
  transformers: "Transformers",
};

export type { TechKey };
