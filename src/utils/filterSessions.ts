import { Category, TutorSession } from '../types/tutoring';

export function filterSessions(list: TutorSession[], query: string, category: Category | 'All') {
  const q = query.trim().toLowerCase();
  return list.filter(
    (s) =>
      (category === 'All' || s.category === category) &&
      (s.subject.toLowerCase().includes(q) || s.tutor.toLowerCase().includes(q)),
  );
}