const choices = new Set(['choice', 'main', 'detail', 'inference', 'vocabulary']);

export function lesson({ id, level, category, accent, title, english, description }, transcript, checks, glossary) {
  return {
    id: `course-${id}`, level, category, accent, title, english, description, transcript, glossary,
    questions: checks.map(([kind, prompt, key, explanation, options]) => {
      if (choices.has(kind)) return { kind, prompt, correct: key, options, explanation };
      if (kind === 'true') return { kind, prompt, correct: key, explanation };
      if (kind === 'dictation') return { kind, prompt, line: key, explanation };
      return { kind, prompt, answers: key, explanation };
    }),
  };
}
