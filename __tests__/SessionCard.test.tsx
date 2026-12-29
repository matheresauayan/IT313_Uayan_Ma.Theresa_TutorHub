import { fireEvent, render, screen } from '@testing-library/react-native';
import { SessionCard } from '@/components/SessionCard';
import { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
  id: 7, subject: 'Calculus 1', tutor: 'Miguel', category: 'Math', description: 'Limits',
  day: 'Mon', start_time: '15:30', end_time: '17:00', room: 'R', lat: 8, lng: 124, seats: 8, color: '#000',
};

test('shows the subject and Booked badge', async () => {
  await render(<SessionCard session={session} booked onPress={() => {}} />);
  expect(screen.getByText('Calculus 1')).toBeTruthy();
  expect(screen.getByText('Booked')).toBeTruthy();
});

test('sends the id when pressed', async () => {
  const onPress = jest.fn();
  await render(<SessionCard session={session} booked={false} onPress={onPress} />);
  await fireEvent.press(screen.getByText('Calculus 1'));
  expect(onPress).toHaveBeenCalledWith(7);
});