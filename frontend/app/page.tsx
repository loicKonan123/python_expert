import Link from "next/link";
import { PolarisLogo } from "@/components/PolarisLogo";
import { Constellation } from "@/components/Constellation";
import { MaterialIcon } from "@/components/MaterialIcon";
import { Tilt3D } from "@/components/Tilt3D";
import { Reveal } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CountUp } from "@/components/CountUp";
import { ScrollToTop } from "@/components/ScrollToTop";
import { LandingNav } from "@/components/LandingNav";
import { InteractiveHero } from "@/components/InteractiveHero";
import type { TechKey } from "@/components/TechIcon";
import { SnapScroll } from "@/components/SnapScroll";

export const metadata = {
  title: "Polaris — Le tuteur dev qui ne ment pas",
  description:
    "Chaque réponse est citée dans la doc officielle de 26 technologies — de Python à PyTorch, de Next.js aux Transformers. Le code généré peut être exécuté en direct.",
};

/**
 * 8 piliers de l'expertise Polaris — du full-stack à l'IA.
 * Chaque pilier groupe ses technos avec leurs icônes officielles.
 */
const PILLARS: Array<{
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  techs: TechKey[];
}> = [
  {
    title: "Fondamentaux du web",
    subtitle: "Comprendre les API, HTTP et la sécurité — MDN, Microsoft, OWASP",
    icon: "school",
    accent: "#38BDF8",
    techs: ["web_fundamentals", "web_glossary", "http", "web_beginners", "web_security"],
  },
  {
    title: "Backend Python",
    subtitle: "Du langage au framework moderne",
    icon: "code",
    accent: "#FFD43B",
    techs: ["python", "fastapi", "pydantic", "sqlalchemy", "httpx", "pytest"],
  },
  {
    title: "Frontend Web",
    subtitle: "Next.js 16, TypeScript strict, Tailwind v4",
    icon: "web",
    accent: "#06B6D4",
    techs: ["nextjs", "typescript", "tailwind", "zod", "tanstack_query", "vitest"],
  },
  {
    title: "Standards web",
    subtitle: "HTML, CSS, JavaScript — la référence MDN",
    icon: "language",
    accent: "#E34F26",
    techs: ["html", "css", "javascript"],
  },
  {
    title: "Écosystème .NET",
    subtitle: "C#, ASP.NET Core, EF Core — Microsoft docs officiels",
    icon: "code_blocks",
    accent: "#a78bfa",
    techs: ["csharp", "aspnet", "efcore"],
  },
  {
    title: "Architecture",
    subtitle: "Les méthodologies qui structurent le code",
    icon: "view_module",
    accent: "#9B82E6",
    techs: ["twelve_factor"],
  },
  {
    title: "DevOps",
    subtitle: "Conteneurisation + CI/CD modernes",
    icon: "rocket_launch",
    accent: "#2496ED",
    techs: ["docker", "github_actions"],
  },
  {
    title: "IA / Machine Learning",
    subtitle: "Du calcul numérique aux LLM — docs officielles",
    icon: "neurology",
    accent: "#EE4C2C",
    techs: ["numpy", "pandas", "sklearn", "pytorch", "transformers"],
  },
];

/** Liste plate des technos pour la belt finale (préserve l'ordre des piliers). */
const ALL_TECHS: TechKey[] = PILLARS.flatMap((p) => p.techs);

/**
 * Données exactes du mockup standalone pour les chips de la section Stack expert :
 * pastille colorée + initiale (glyph) + label. Reproduit fidèlement le HTML.
 */
const TECH: Record<TechKey, { color: string; glyph: string; label: string }> = {
  web_fundamentals: { color: "#38BDF8", glyph: "W", label: "Fondamentaux MDN" },
  web_glossary: { color: "#38BDF8", glyph: "G", label: "Glossaire MDN" },
  http: { color: "#38BDF8", glyph: "H", label: "HTTP" },
  web_beginners: { color: "#38BDF8", glyph: "M", label: "Ateliers Microsoft" },
  web_security: { color: "#38BDF8", glyph: "S", label: "OWASP" },
  python:         { color: "#FFD43B", glyph: "Py", label: "Python" },
  fastapi:        { color: "#009688", glyph: "F",  label: "FastAPI" },
  pydantic:       { color: "#E92063", glyph: "Pd", label: "Pydantic" },
  sqlalchemy:     { color: "#bb4b2c", glyph: "SQ", label: "SQLAlchemy" },
  httpx:          { color: "#7a52c7", glyph: "Hx", label: "HTTPX" },
  pytest:         { color: "#0a9edc", glyph: "Pt", label: "pytest" },
  nextjs:         { color: "#e8e9ee", glyph: "N",  label: "Next.js" },
  typescript:     { color: "#3178C6", glyph: "TS", label: "TypeScript" },
  tailwind:       { color: "#06B6D4", glyph: "TW", label: "Tailwind" },
  zod:            { color: "#3068B7", glyph: "Z",  label: "Zod" },
  tanstack_query: { color: "#FF4154", glyph: "TQ", label: "TanStack Query" },
  vitest:         { color: "#FCC72B", glyph: "Vi", label: "Vitest" },
  html:           { color: "#E34F26", glyph: "H5", label: "HTML" },
  css:            { color: "#1572B6", glyph: "C3", label: "CSS" },
  javascript:     { color: "#F7DF1E", glyph: "JS", label: "JavaScript" },
  csharp:         { color: "#9B82E6", glyph: "C#", label: "C#" },
  aspnet:         { color: "#7c4ddb", glyph: "A",  label: "ASP.NET Core" },
  efcore:         { color: "#7c4ddb", glyph: "EF", label: "EF Core" },
  twelve_factor:  { color: "#79589F", glyph: "12", label: "12-Factor" },
  docker:         { color: "#2496ED", glyph: "D",  label: "Docker" },
  github_actions: { color: "#3a8eff", glyph: "GH", label: "GitHub Actions" },
  numpy:          { color: "#4DABCF", glyph: "Np", label: "NumPy" },
  pandas:         { color: "#E70488", glyph: "Pa", label: "Pandas" },
  sklearn:        { color: "#F7931E", glyph: "Sk", label: "scikit-learn" },
  pytorch:        { color: "#EE4C2C", glyph: "Pt", label: "PyTorch" },
  transformers:   { color: "#FFD21E", glyph: "HF", label: "Transformers" },
};

export default function Landing() {
  return (
    <main className="relative min-h-screen flex flex-col tech-grid overflow-x-clip">
      <SnapScroll />
      <ScrollProgress />
      <ScrollToTop />
      <LandingNav />

      {/* Hero — section pleine viewport, copie centrée, stats sous le CTA */}
      <section className="snap-section relative px-gutter min-h-screen flex items-center justify-center max-w-6xl mx-auto w-full">
        <Constellation
          className="absolute inset-0 -z-10 pointer-events-none"
          density={3}
          uid="hero"
        />
        <ParticlesLayer />

        {/* Copie centrée — prend tout l'espace vertical du viewport */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-[clamp(36px,6vw,72px)] font-extrabold tracking-[-0.02em] leading-[1.05] mb-5">
            L&apos;expert dev, du full-stack à l&apos;IA
            <br />
            <span className="text-accent">qui ne ment pas.</span>
          </h1>

          <p className="text-[17px] sm:text-[19px] text-on-surface-variant leading-[1.55] mb-8 max-w-2xl mx-auto">
            Python, .NET, Next.js, Docker, CI/CD, PyTorch —{" "}
            <span className="text-on-surface font-medium">
              chaque réponse est citée dans la doc officielle
            </span>
            , chaque ligne de code est{" "}
            <span className="text-on-surface font-medium">
              exécutée en sandbox
            </span>
            . Zéro hallucination, zéro version périmée.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/app"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-accent text-surface text-[15px] font-semibold shadow-[0_10px_30px_-8px_rgba(251,191,36,0.4)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              Commencer
            </Link>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container-low border border-outline-variant/60 text-[15px] text-on-surface hover:border-action/40 hover:bg-surface-container transition-colors"
            >
              Voir la démo
            </a>
          </div>

          {/* Mini bandeau stats — absorbé dans le hero pour libérer un viewport */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <Stat label="Truth accuracy" color="var(--color-accent)">
              <CountUp to={99.8} decimals={1} suffix="%" />
            </Stat>
            <Stat label="Inference delay" color="var(--color-on-surface)">
              <CountUp to={0} suffix="ms" />
            </Stat>
            <Stat label="Corpus indexés" color="var(--color-action)">
              <CountUp to={27} />
            </Stat>
            <Stat label="Chunks indexés" color="var(--color-on-surface)">
              <CountUp to={99650} duration={1800} />
            </Stat>
          </div>

          {/* Cue de scroll discret pour signaler le contenu en-dessous */}
          <a
            href="#demo"
            aria-label="Voir la démo en dessous"
            className="mt-10 inline-flex flex-col items-center gap-2 text-on-surface-variant/50 hover:text-on-surface-variant transition-colors"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest">
              Scroll
            </span>
            <MaterialIcon name="keyboard_arrow_down" className="text-[20px] animate-bounce" />
          </a>
        </div>
      </section>

      {/* Démo interactive — section dédiée sous le pli */}
      <section id="demo" className="snap-section relative px-gutter py-10 max-w-6xl mx-auto w-full flex flex-col justify-center">
        <Reveal>
          <SectionHeader
            kicker="Démo live"
            title="Polaris en action"
            subtitle="Une vraie conversation, des vraies sources, du code qui tourne."
          />
        </Reveal>
        <InteractiveHero />
      </section>

      {/* Bento grid USPs — style Stitch (7+5+12) */}
      <section id="how" className="snap-section px-gutter py-10 max-w-6xl mx-auto w-full flex flex-col justify-center">
        <Reveal>
          <SectionHeader
            kicker="Comment ça marche"
            title="Trois piliers, aucun compromis"
            subtitle="Polaris ne se contente pas de générer du texte. Il cite, il exécute, il croise les sources."
          />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1 — Sourced (col-span-7) avec mini badges */}
          <Reveal delay={0} className="md:col-span-7">
            <Tilt3D className="h-full" maxTilt={6}>
              <article className="glass-card-strong h-full p-7 rounded-3xl space-y-4 hover:border-accent/30 transition-colors">
                <h2 className="text-[22px] font-semibold text-on-surface">
                  Sourcé, jamais inventé
                </h2>
                <p className="text-[14px] text-on-surface-variant leading-[1.6]">
                  Chaque affirmation pointe vers un extrait de la doc officielle,
                  citable d'un clic. Pas d'hallucination, pas de version périmée.
                </p>
                {/* Mini widget : barres de couverture des 3 plus gros corpus */}
                <div className="space-y-2 pt-2">
                  <CoverageBar label="Python 3.15" pct={92} color="#FFD43B" />
                  <CoverageBar label="FastAPI" pct={88} color="#009688" />
                  <CoverageBar label="Next.js 16" pct={84} color="#FFFFFF" />
                </div>
              </article>
            </Tilt3D>
          </Reveal>

          {/* Card 2 — Executed live (col-span-5) avec code window */}
          <Reveal delay={120} className="md:col-span-5">
            <Tilt3D className="h-full" maxTilt={6}>
              <article className="glass-card-strong h-full p-7 rounded-3xl space-y-4 hover:border-accent/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-[#818cf8]/20 flex items-center justify-center">
                  <MaterialIcon name="play_circle" filled className="text-accent text-[24px]" />
                </div>
                <h2 className="text-[22px] font-semibold text-on-surface">
                  Exécuté en direct
                </h2>
                <p className="text-[14px] text-on-surface-variant leading-[1.6]">
                  Le code Python tourne dans un sandbox isolé avec kernel
                  persistant. Tu lis, modifies, exécutes — sans quitter le chat.
                </p>
                <MiniCodeWindow />
              </article>
            </Tilt3D>
          </Reveal>

          {/* Card 3 — Vue d'ensemble des corpus (col-span-12) */}
          <Reveal delay={240} className="md:col-span-12">
            <Tilt3D className="h-full" maxTilt={3}>
              <article className="glass-card-strong p-7 rounded-3xl space-y-5 hover:border-accent/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-[22px] font-semibold text-on-surface">
                      L'expertise dev en 31 corpus
                    </h2>
                    <p className="text-[14px] text-on-surface-variant leading-[1.6] mt-1">
                      Du langage au framework, du frontend au .NET, de l'ORM
                      aux tests, de l'archi au DevOps, du calcul numérique à
                      l'IA. Toutes les docs sont{" "}
                      <span className="text-on-surface font-medium">
                        officielles, à jour, et indexées localement
                      </span>
                      .
                    </p>
                  </div>
                </div>
                {/* Belt — pastille colorée + initiale + label (style cohérent avec Stack expert) */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {ALL_TECHS.map((tech, i) => {
                    const t = TECH[tech];
                    return (
                      <Reveal key={tech} delay={i * 30} translateY={8}>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-[12px] font-mono">
                          <span
                            className="w-3 h-3 rounded-[3px] inline-flex items-center justify-center text-[7px] font-bold shrink-0"
                            style={{ background: t.color, color: "#0a0a14" }}
                          >
                            {t.glyph}
                          </span>
                          {t.label}
                        </span>
                      </Reveal>
                    );
                  })}
                </div>
              </article>
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      {/* Stack expert — 6 piliers avec icônes officielles */}
      <section id="stack" className="snap-section px-gutter py-10 max-w-6xl mx-auto w-full flex flex-col justify-center">
        <Reveal>
          <SectionHeader
            kicker="Stack expert"
            title="8 piliers, 31 corpus, une seule étoile"
            subtitle="Polaris couvre tout ce dont un dev a besoin pour livrer en production : du code au déploiement, des tests à l'architecture, jusqu'au machine learning."
          />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 80}>
              <Tilt3D maxTilt={5} className="h-full">
                <article className="glass-card h-full rounded-2xl flex flex-col gap-4 p-6 hover:border-accent/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${pillar.accent}4d, ${pillar.accent}14)`,
                        border: `1px solid ${pillar.accent}59`,
                      }}
                    >
                      <span style={{ color: pillar.accent }}>
                        <MaterialIcon name={pillar.icon} filled className="text-[20px]" />
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[15px] font-semibold text-on-surface leading-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-[12px] text-on-surface-variant/80 leading-[1.4] mt-0.5">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.techs.map((tech) => {
                      const t = TECH[tech];
                      return (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-[9px] py-[5px] rounded-[7px] bg-on-surface/[0.03] border border-on-surface/[0.08] text-[11px] font-mono text-on-surface-variant"
                        >
                          <span
                            className="w-3 h-3 rounded-[3px] inline-flex items-center justify-center text-[7px] font-bold shrink-0"
                            style={{ background: t.color, color: "#0a0a14" }}
                          >
                            {t.glyph}
                          </span>
                          {t.label}
                        </span>
                      );
                    })}
                  </div>
                </article>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Showcase identité — 3 variantes du logo */}
      <Reveal>
        <section id="brand" className="snap-section px-gutter py-10 max-w-5xl mx-auto w-full flex flex-col justify-center">
          <SectionHeader
            kicker="Identité"
            title="Une étoile, trois visages"
            subtitle="Le logo Polaris représente l'étoile polaire — ton point de repère dans l'univers du code. Animée pour les surfaces vivantes, statique pour la sobriété, monochrome pour le contexte."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <LogoVariantCard variant="animated" label="Animée" sub="Hero · CTA · landing" />
            <LogoVariantCard variant="static" label="Statique" sub="Listings · OG · favicon" />
            <LogoVariantCard variant="mono" label="Monochrome" sub="Sidebar · footer · inline" />
          </div>
        </section>
      </Reveal>

      {/* Comparaison */}
      <Reveal>
        <section id="comparison" className="snap-section px-gutter py-10 max-w-5xl mx-auto w-full flex flex-col justify-center">
          <SectionHeader
            kicker="Comparaison"
            title="Polaris vs LLM générique"
            subtitle="La même question. Deux postures radicalement différentes."
          />
          <ComparisonTable />
        </section>
      </Reveal>

      {/* CTA final */}
      <Reveal>
      <section className="snap-section px-gutter py-10 max-w-3xl mx-auto w-full text-center flex flex-col justify-center">
        <Tilt3D maxTilt={6}>
        <div className="glass-card-strong p-10 rounded-3xl space-y-5">
          <div className="flex justify-center">
            <PolarisLogo size={80} variant="animated" uid="cta" />
          </div>
          <h2 className="text-[28px] font-semibold tracking-tight">
            Prêt à coder avec une vraie boussole ?
          </h2>
          <p className="text-on-surface-variant">
            Aucune inscription. Aucune télémétrie. Tout tourne en local sauf
            l'API de complétion (clé optionnelle).
          </p>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent text-surface text-[15px] font-semibold shadow-[0_10px_40px_-10px_rgba(251,191,36,0.5)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
          >
            <MaterialIcon name="arrow_forward" />
            Ouvrir Polaris
          </Link>
        </div>
        </Tilt3D>
      </section>
      </Reveal>

      <FooterLanding />

    </main>
  );
}

/** En-tête de section — kicker (label ambre), titre gradient, sous-titre. */
function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 text-center">
      <p className="text-[11px] font-mono uppercase tracking-widest text-accent mb-3">
        {kicker}
      </p>
      <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold tracking-tight leading-tight text-on-surface">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] text-on-surface-variant max-w-2xl mx-auto leading-[1.6]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Carte d'une variante de logo — gros logo centré + label + tagline. */
function LogoVariantCard({
  variant,
  label,
  sub,
}: {
  variant: "animated" | "static" | "mono";
  label: string;
  sub: string;
}) {
  return (
    <Tilt3D maxTilt={6}>
      <article className="glass-card-strong h-full p-6 rounded-3xl flex flex-col items-center text-center space-y-4 hover:border-accent/30 transition-colors">
        <div className="w-32 h-32 flex items-center justify-center">
          <PolarisLogo
            size={120}
            variant={variant}
            color={variant === "mono" ? "var(--color-primary-fixed-dim)" : undefined}
            uid={`variant-${variant}`}
          />
        </div>
        <div>
          <h3 className="text-[15px] font-semibold text-on-surface">{label}</h3>
          <p className="text-[11px] font-mono uppercase tracking-widest text-on-surface-variant/70 mt-1">
            {sub}
          </p>
        </div>
      </article>
    </Tilt3D>
  );
}

/** Table comparant Polaris à un LLM générique, ligne par ligne. */
function ComparisonTable() {
  const rows: Array<{ feature: string; polaris: string; generic: string }> = [
    {
      feature: "Sources citées",
      polaris: "Chaque ligne pointe vers la doc officielle",
      generic: "Affirmations sans source vérifiable",
    },
    {
      feature: "Exécution code",
      polaris: "Python (kernel persistant) + C# (dotnet-script) en sandbox",
      generic: "Texte non vérifié, à copier-coller",
    },
    {
      feature: "Couverture stack",
      polaris: "Backend, frontend, .NET, archi, DevOps, IA (26 technos)",
      generic: "Réponses génériques, profondeur inégale",
    },
    {
      feature: "Versions",
      polaris: "Python 3.15, .NET 11, Next.js 16, Tailwind v4",
      generic: "Souvent périmées (knowledge cutoff)",
    },
    {
      feature: "Corpus",
      polaris: "31 sources documentaires (MDN, Microsoft, OWASP inclus)",
      generic: "Données génériques mélangées",
    },
    {
      feature: "Curriculum guidé",
      polaris: "540 concepts structurés en 55 niveaux pédagogiques",
      generic: "Aucun parcours, l'utilisateur se débrouille",
    },
    {
      feature: "Vie privée",
      polaris: "Indexation locale, pas de télémétrie",
      generic: "Données envoyées au fournisseur",
    },
  ];

  return (
    <Tilt3D maxTilt={3}>
      <div className="glass-card-strong rounded-3xl overflow-hidden">
        <div className="grid grid-cols-12 px-6 py-4 border-b border-on-surface/10 text-[11px] font-mono uppercase tracking-widest text-on-surface-variant">
          <div className="col-span-4">Critère</div>
          <div className="col-span-4 text-accent flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Polaris
          </div>
          <div className="col-span-4">LLM générique</div>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.feature}
            className={`grid grid-cols-12 px-6 py-4 text-[14px] ${
              i < rows.length - 1 ? "border-b border-on-surface/10" : ""
            }`}
          >
            <div className="col-span-4 text-on-surface font-medium">{r.feature}</div>
            <div className="col-span-4 flex items-start gap-2 text-on-surface">
              <span className="text-green-400 mt-0.5 shrink-0">✓</span>
              {r.polaris}
            </div>
            <div className="col-span-4 flex items-start gap-2 text-on-surface-variant">
              <span className="text-error mt-0.5 shrink-0">✗</span>
              {r.generic}
            </div>
          </div>
        ))}
      </div>
    </Tilt3D>
  );
}

/** Footer expansif 4 colonnes inspiré de la light landing Stitch. */
function FooterLanding() {
  return (
    <footer className="mt-20 border-t border-on-surface/10 px-gutter py-12 max-w-6xl mx-auto w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1 space-y-3">
          <Link
            href="/"
            aria-label="Retour à l'accueil Polaris"
            className="flex items-center gap-2 group w-fit"
          >
            <PolarisLogo size={28} variant="animated" uid="footer" />
            <span className="text-[18px] font-semibold tracking-tight bg-gradient-to-br from-[#818cf8] to-accent bg-clip-text text-transparent group-hover:brightness-110 transition-all">
              Polaris
            </span>
          </Link>
          <p className="text-[12px] text-on-surface-variant/70 leading-[1.5] max-w-xs">
            Le tuteur dev qui ne ment pas. Chaque réponse est sourcée, chaque
            code est exécuté.
          </p>
        </div>

        <FooterCol
          title="Produit"
          links={[
            { label: "Application", href: "/app" },
            { label: "Curriculum", href: "/app" },
            { label: "Sandbox", href: "/app" },
          ]}
        />
        <FooterCol
          title="Légal"
          links={[
            { label: "Confidentialité", href: "#" },
            { label: "Conditions", href: "#" },
            { label: "Licence", href: "#" },
          ]}
        />
      </div>

      <div className="flex items-center justify-center sm:justify-start pt-6 border-t border-on-surface/10 text-[11px] font-mono uppercase tracking-widest text-on-surface-variant/60">
        <span>v1.0.0 · © 2026 Polaris </span>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-[10px] font-mono uppercase tracking-widest text-accent">
        {title}
      </h3>
      <ul className="space-y-1.5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-[12px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Statistique clé du bandeau hero — chiffre coloré + label monospace. */
function Stat({
  label,
  color,
  children,
}: {
  label: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card rounded-2xl p-5 text-center">
      <div
        className="text-[28px] sm:text-[34px] font-extrabold leading-none tabular-nums"
        style={{ color }}
      >
        {children}
      </div>
      <div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-on-surface-variant/70">
        {label}
      </div>
    </div>
  );
}

/** Barre de couverture pour mini-widget — label + barre proportionnelle. */
function CoverageBar({
  label,
  pct,
  color,
}: {
  label: string;
  pct: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 bg-surface-container-low/50 p-2.5 rounded-lg border border-outline-variant/20">
      <span className="font-mono text-[11px] text-on-surface w-24 shrink-0">
        {label}
      </span>
      <div className="flex-1 h-1 bg-on-surface/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="font-mono text-[10px] text-on-surface-variant/70 shrink-0">
        {pct}%
      </span>
    </div>
  );
}

/** Mini fenêtre de code décorative — chrome macOS + 4 lignes Python colorées. */
function MiniCodeWindow() {
  return (
    <div className="hero-code-preview rounded-xl p-3 font-mono text-[12px] border border-outline-variant/30 shadow-2xl">
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-outline-variant/20">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
          <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
          <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-[10px] text-on-surface-variant/60">
          sandbox.py
        </span>
        <span className="text-[10px] text-accent flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          run
        </span>
      </div>
      <code className="block text-action">from polaris import truth</code>
      <code className="block text-accent">result = truth.cite(query)</code>
      <code className="block text-on-surface pl-3">→ ["python.org/3/...", ...]</code>
      <code className="block text-action">assert no_hallucination</code>
    </div>
  );
}

/** Couche de 24 particules réparties horizontalement avec délais variés. */
function ParticlesLayer() {
  const particles = [
    { left: "4%",  color: "var(--color-accent)", dur: "9s",  delay: "0s" },
    { left: "8%",  color: "#818cf8", dur: "11s", delay: "1.5s" },
    { left: "13%", color: "#818cf8", dur: "8s",  delay: "3s" },
    { left: "17%", color: "var(--color-accent)", dur: "10s", delay: "0.8s" },
    { left: "21%", color: "#818cf8", dur: "12s", delay: "2.2s" },
    { left: "26%", color: "var(--color-accent)", dur: "9s",  delay: "4s" },
    { left: "31%", color: "#818cf8", dur: "11s", delay: "1.2s" },
    { left: "36%", color: "#a78bfa", dur: "8s",  delay: "3.5s" },
    { left: "41%", color: "var(--color-accent)", dur: "10s", delay: "2s" },
    { left: "46%", color: "#818cf8", dur: "12s", delay: "0.5s" },
    { left: "51%", color: "#a78bfa", dur: "9s",  delay: "4.5s" },
    { left: "55%", color: "var(--color-accent)", dur: "11s", delay: "3.2s" },
    { left: "60%", color: "#818cf8", dur: "10s", delay: "0.3s" },
    { left: "64%", color: "var(--color-accent)", dur: "8s",  delay: "2.7s" },
    { left: "68%", color: "#818cf8", dur: "12s", delay: "1s" },
    { left: "72%", color: "#a78bfa", dur: "9s",  delay: "4.2s" },
    { left: "76%", color: "var(--color-accent)", dur: "11s", delay: "2.4s" },
    { left: "80%", color: "#818cf8", dur: "10s", delay: "0.6s" },
    { left: "84%", color: "var(--color-accent)", dur: "8s",  delay: "3.8s" },
    { left: "88%", color: "#a78bfa", dur: "12s", delay: "1.8s" },
    { left: "91%", color: "#818cf8", dur: "9s",  delay: "4.8s" },
    { left: "94%", color: "var(--color-accent)", dur: "11s", delay: "0.9s" },
    { left: "97%", color: "#818cf8", dur: "10s", delay: "2.6s" },
    { left: "99%", color: "var(--color-accent)", dur: "12s", delay: "3.4s" },
  ];
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="polaris-particle"
          style={
            {
              "--p-left": p.left,
              "--p-color": p.color,
              "--p-dur": p.dur,
              "--p-delay": p.delay,
              bottom: "20%",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
