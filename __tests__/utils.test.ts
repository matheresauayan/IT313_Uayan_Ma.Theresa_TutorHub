import { TutorSession } from '@/types/tutoring';
import { distanceM } from '@/utils/distance';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const base: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming', description: 'd',
  day: 'Mon', start_time: '13:00', end_time: '14:30', room: 'Lab', lat: 8, lng: 124, seats: 5, color: '#000',
};
const make = (change: Partial<TutorSession>) => ({ ...base, id: 2, ...change });

test('filter matches tutor without case', () => {
  expect(filterSessions([base], 'ANA', 'All')).toHaveLength(1);
});
test('filter by category', () => {
  expect(filterSessions([base], '', 'Math')).toHaveLength(0);
});
test('overlap conflicts', () => {
  expect(hasConflict(make({ start_time: '14:00', end_time: '15:00' }), [base])).toEqual(base);
});
test('touching times do not conflict', () => {
  expect(hasConflict(make({ start_time: '14:30', end_time: '16:00' }), [base])).toBeNull();
});
test('different days do not conflict', () => {
  expect(hasConflict(make({ day: 'Tue' }), [base])).toBeNull();
});
test('empty list has no conflict', () => {
  expect(hasConflict(base, [])).toBeNull();
});
test('one degree of latitude is about 111 km', () => {
  expect(distanceM(0, 0, 1, 0)).toBeCloseTo(111195, -1);
});