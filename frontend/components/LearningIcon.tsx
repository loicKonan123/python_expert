/** Local SVGs for learning topics; no external font or image request required. */
const paths = {
  phone: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z", "M10 5h4M11 19h2"],
  globe: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", "M3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18Z"],
  book: ["M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14"],
  network: ["M5 7h14m-4-4 4 4-4 4M19 17H5m4-4-4 4 4 4"],
  code: ["m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"],
  shield: ["M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7l-9-4Z", "m8 12 3 3 5-6"],
  access: ["M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM4 9h16M12 9v5m0 0-5 7m5-7 5 7"],
  debug: ["M8 9h8v7a4 4 0 0 1-8 0V9Zm1 0V7a3 3 0 0 1 6 0v2M4 11h4m8 0h4M3 16h5m8 0h5M6 21l3-3m6 0 3 3M12 10v9"],
  server: ["M4 3h16v7H4V3Zm0 11h16v7H4v-7ZM7 6h.01M7 17h.01M11 6h6m-6 11h6"],
  identity: ["M15 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 20v-2a6 6 0 0 1 9-5", "M14 15h7v6h-7v-6Zm1 0v-2a2.5 2.5 0 0 1 5 0v2"],
  api: ["M9 3H6v6l-3 3 3 3v6h3m6-18h3v6l3 3-3 3v6h-3M10 12h4"],
  architecture: ["M9 3h6v5H9V3ZM3 16h6v5H3v-5Zm12 0h6v5h-6v-5ZM12 8v4M6 16v-4h12v4"],
  quiz: ["M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"],
  workshop: ["m4 8 4 4-4 4m7 0h5", "M2 3h20v18H2V3Z"],
} as const;

export type LearningIconName = keyof typeof paths;

export function LearningIcon({ name, size = 24, className = "" }: { name: LearningIconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      focusable="false" className={`shrink-0 ${className}`}>
      {paths[name].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
