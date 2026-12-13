import { CURRICULUM, type Level } from "./curriculum";
import { MOBILE_CURRICULUM, FLUTTER_CURRICULUM, REACT_NATIVE_CURRICULUM } from "./mobile-curriculum";
import { WEB_CURRICULUM } from "./web-curriculum";
import { SECURITY_CURRICULUM } from "./security-curriculum";

export function summarizeCurriculum(levels: Level[]) {
  const concepts = levels.flatMap((level) => level.concepts);
  return {
    levels: levels.length,
    concepts: concepts.length,
    workshops: concepts.filter((concept) => concept.fr.startsWith("Atelier :")).length,
    quizzes: concepts.filter((concept) => concept.fr.startsWith("Quiz :")).length,
  };
}

export const CURRICULUM_STATS = summarizeCurriculum(CURRICULUM);
export const WEB_STATS = summarizeCurriculum(WEB_CURRICULUM);
export const SECURITY_STATS = summarizeCurriculum(SECURITY_CURRICULUM);
export const DOCUMENT_CORPORA_COUNT = new Set(CURRICULUM.map((level) => level.corpus).filter((corpus) => corpus !== "self")).size;

export const MOBILE_STATS = summarizeCurriculum(MOBILE_CURRICULUM);
export const FLUTTER_STATS = summarizeCurriculum(FLUTTER_CURRICULUM);
export const REACT_NATIVE_STATS = summarizeCurriculum(REACT_NATIVE_CURRICULUM);
