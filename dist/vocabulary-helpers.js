export function lesson(level, id, title, summary, goal, [scenarioEn, scenarioVi], rows, exercises, task, references) {
  const entries = rows.trim().split('\n').map(line => {
    const [kind, en, vi, use, example, exampleVi, alternative] = line.split('|').map(part => part.trim());
    if (!kind || !en || !vi || !use || !example || !exampleVi) throw new Error('Incomplete vocabulary row in ' + id);
    return { kind, en, vi, use, example, exampleVi, alternative };
  });
  return { level, id, title, summary, goal, scenarioEn, scenarioVi, entries, exercises, task, references };
}

export const choice = (prompt, options, answer, explanation) => ({ kind: 'choice', prompt, options, answers: [answer], explanation });
export const fill = (prompt, answers, explanation) => ({ kind: 'text', prompt, answers, explanation });
export const task = (prompt, example, exampleVi, ...checklist) => ({ prompt, example, exampleVi, checklist });
export const cam = (entry, name) => [`Cambridge · ${name ?? entry.replace(/-/g, ' ')}`, `https://dictionary.cambridge.org/dictionary/english/${entry}`];
export const mw = entry => [`Merriam-Webster · ${entry}`, `https://www.merriam-webster.com/dictionary/${encodeURIComponent(entry)}`];
