import Link from "next/link";
import { WEB_CURRICULUM } from "@/lib/web-curriculum";
import { SECURITY_CURRICULUM } from "@/lib/security-curriculum";
import { WEB_STATS, SECURITY_STATS, MOBILE_STATS, FLUTTER_STATS, REACT_NATIVE_STATS } from "@/lib/curriculum-stats";
import { FLUTTER_CURRICULUM, REACT_NATIVE_CURRICULUM } from "@/lib/mobile-curriculum";
import { LearningIcon, type LearningIconName } from "./LearningIcon";

const levelIcons: Record<string, LearningIconName> = {
  DART1: "code", DART2: "network", FL1: "phone", FL2: "api", FL3: "architecture", FL4: "server",
  REACT1: "code", REACT2: "architecture", RN1: "phone", RN2: "shield", EXPO1: "phone", EXPO2: "server",
  WEB1: "globe", WEB2: "book", WEB3: "network", WEB4: "code", WEB5: "shield",
  WEB6: "access", WEB7: "debug", WEB8: "server",
  SEC1: "identity", SEC2: "api", SEC3: "shield", SEC4: "architecture",
};

export function LearningPaths() {
  const paths = [
    { title: "Crée tes applications Flutter", intro: "Apprends Dart, construis tes interfaces, organise tes données et prépare une application Android et iOS avec des tests.",
      icon: "phone" as const, label: "Dart · Flutter · Sources officielles", levels: FLUTTER_CURRICULUM, stats: FLUTTER_STATS, color: "#54C5F8", cta: "Explorer Dart et Flutter" },
    { title: "Passe au mobile avec React Native", intro: "Des composants React aux applications natives : navigation, stockage sécurisé, tests et distribution avec Expo.",
      icon: "phone" as const, label: "React · React Native · Expo", levels: REACT_NATIVE_CURRICULUM, stats: REACT_NATIVE_STATS, color: "#61DAFB", cta: "Explorer React Native et Expo" },
    { title: "Construis tes bases web", intro: "Du premier échange HTTP à une application accessible : comprends, pratique et teste tes acquis.",
      icon: "globe" as const, label: "MDN · Microsoft · OWASP", levels: WEB_CURRICULUM, stats: WEB_STATS, color: "#38BDF8", cta: "Explorer les fondamentaux" },
    { title: "Approfondis la sécurité", intro: "Identité, API, protection des applications et exploitation : apprends à concevoir et vérifier tes défenses.",
      icon: "shield" as const, label: "OWASP · Documentation officielle", levels: SECURITY_CURRICULUM, stats: SECURITY_STATS, color: "#A78BFA", cta: "Explorer la sécurité" },
  ];
  return (
    <section id="parcours" className="snap-section scroll-mt-20 px-gutter py-20 max-w-6xl mx-auto w-full flex flex-col justify-center">
      <div className="mb-10 max-w-2xl">
        <p className="text-accent text-xs font-mono uppercase tracking-[0.2em] mb-3">Apprendre, puis mettre en pratique</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Un parcours pour comprendre.<br /><span className="text-on-surface-variant">Des exercices pour progresser.</span></h2>
        <p className="text-on-surface-variant leading-relaxed">Des sujets cliquables, des ateliers guidés et des quiz, avec un accès direct aux sources officielles sur GitHub.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {paths.map((path) => (
          <article key={path.title} className="glass-card rounded-3xl p-5 sm:p-7 flex flex-col border-t-2" style={{ borderTopColor: path.color }}>
            <div className="flex items-center gap-3 mb-5" style={{ color: path.color }}>
              <span className="p-3 rounded-2xl" style={{ background: `${path.color}18` }}><LearningIcon name={path.icon} size={28} /></span>
              <span className="text-xs font-mono uppercase tracking-wider">{path.label}</span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">{path.title}</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant mb-5">{path.intro}</p>
            <div className="flex flex-wrap gap-2 text-xs font-mono mb-6">
              <span className="rounded-full px-3 py-1.5 bg-on-surface/5">{path.stats.concepts} sujets</span>
              <span className="rounded-full px-3 py-1.5 bg-on-surface/5">{path.stats.levels} niveaux</span>
              <span className="rounded-full px-3 py-1.5 bg-on-surface/5">{path.stats.workshops} ateliers · {path.stats.quizzes} quiz</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-7">
              {path.levels.map((level) => (
                <li key={level.num} className="flex items-start gap-2.5 rounded-xl border border-outline-variant/30 bg-on-surface/[0.02] p-3">
                  <span style={{ color: path.color }} className="mt-0.5"><LearningIcon name={levelIcons[level.num]} size={19} /></span>
                  <div className="min-w-0"><p className="text-[13px] leading-snug font-medium">{level.title}</p><p className="text-[11px] text-on-surface-variant mt-1">{level.num} · {level.concepts.length} sujets</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <p className="text-xs text-on-surface-variant mb-4">Dans Polaris, ouvre un niveau dans la barre latérale pour choisir ton premier sujet.</p>
              <Link href="/app" className="inline-flex items-center justify-center gap-2 w-full rounded-xl py-3 px-4 border border-outline-variant/50 hover:bg-on-surface/5 transition-colors text-sm font-semibold" style={{ color: path.color }}>
                <LearningIcon name="book" size={18} />{path.cta}<span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-2"><LearningIcon name="workshop" size={19} />{WEB_STATS.workshops + SECURITY_STATS.workshops + MOBILE_STATS.workshops} ateliers : proposer, construire, corriger</span>
        <span className="inline-flex items-center gap-2"><LearningIcon name="quiz" size={19} />{WEB_STATS.quizzes + SECURITY_STATS.quizzes + MOBILE_STATS.quizzes} quiz : une question à la fois</span>
      </div>
    </section>
  );
}
