import { lessons as everydayLessons } from './lessons.js';
import { hospitalityLessons } from './hospitality.js';
import { everydayAlternatives, everydayExtensions } from './dialogue-expansion-a.js';
import { hospitalityAlternatives, hospitalityExtensions } from './dialogue-expansion-b.js';
import { newDialogueLessons } from './dialogue-expansion-c.js';

function expandLessons(lessons, alternatives, extensions) {
  return lessons.map(lesson => ({
    ...lesson,
    minutes: Math.max(lesson.minutes, lesson.level === 'beginner' ? 8 : 10),
    turns: [
      ...lesson.turns.map((turn, index) => ({ ...turn, alternatives: alternatives[lesson.id][index] })),
      ...extensions[lesson.id],
    ],
  }));
}

export const lessons = [
  ...expandLessons(everydayLessons, everydayAlternatives, everydayExtensions),
  ...expandLessons(hospitalityLessons, hospitalityAlternatives, hospitalityExtensions),
  ...newDialogueLessons,
];

export const speakingDrills = lessons.flatMap(lesson => [0, 3, 6, 9].map(index => ({
  ...lesson,
  id: 'drill-' + lesson.id + '-' + (index + 1),
  sourceLessonId: lesson.id,
  sourceTurnIndex: index,
  title: lesson.title + ' · Lượt ' + (index + 1),
  label: lesson.title,
  subtitle: lesson.turns[index].prompt,
  minutes: 1,
  turns: [lesson.turns[index]],
})));
