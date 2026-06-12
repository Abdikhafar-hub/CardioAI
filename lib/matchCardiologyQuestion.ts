import {
  cardiologyKnowledge,
  fallbackCardiologyResponse,
} from "@/lib/cardiologyKnowledge";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function matchCardiologyQuestion(input: string) {
  const normalizedInput = normalize(input);

  if (!normalizedInput) {
    return fallbackCardiologyResponse;
  }

  const scoredMatches = cardiologyKnowledge.map((entry) => {
    let score = 0;

    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalize(keyword);
      if (normalizedInput.includes(normalizedKeyword)) {
        score += normalizedKeyword.includes(" ") ? 4 : 2;
      }
    }

    const questionTerms = normalize(entry.question).split(" ");
    for (const term of questionTerms) {
      if (term.length > 2 && normalizedInput.includes(term)) {
        score += 1;
      }
    }

    return {
      ...entry,
      score,
    };
  });

  const bestMatch = scoredMatches.sort((a, b) => b.score - a.score)[0];

  return bestMatch && bestMatch.score > 0
    ? bestMatch.answer
    : fallbackCardiologyResponse;
}
