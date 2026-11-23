const levels = { A1: 'beginner', A2: 'beginner', B1: 'intermediate', B2: 'advanced', C1: 'advanced' };

export function line([prompt, promptVi], [answer, answerVi], [other, otherVi], match, hint, [react, reactVi]) {
  return { prompt, promptVi, answer, answerVi, alternatives: [{ en: other, vi: otherVi }],
    matches: [match], hint, react, reactVi };
}

export function scene(meta, turns, choices = []) {
  for (const [index, when, [en, vi], next] of choices) {
    (turns[index].followups ||= []).push({ when, en, vi, next });
  }
  return {
    ...meta,
    id: 'chat-' + meta.id,
    track: meta.track || 'everyday',
    icon: meta.icon || 'chat',
    color: meta.color || '#3C8266',
    level: levels[meta.cefr],
    minutes: ['A1', 'A2'].includes(meta.cefr) ? 8 : 11,
    turns,
  };
}
