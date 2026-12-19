export const INTENTS = [
  { id: "code", label: "Code", icon: "code", hint: "Du code prêt à utiliser, avec le minimum de texte." },
  { id: "explain", label: "Explain", icon: "school", hint: "Une explication pas à pas avec un exemple." },
  { id: "short", label: "Short", icon: "bolt", hint: "La réponse directe en une ou deux phrases." },
] as const;

export type Intent = (typeof INTENTS)[number]["id"];

export function restoreIntent(saved: string | null): Intent | null {
  if (saved === "generate") return "code";
  return INTENTS.find(({ id }) => id === saved)?.id ?? null;
}
