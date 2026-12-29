import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { getSessions } from '@/services/sessionsApi';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ navigate: jest.fn() }) }));
jest.mock('@/services/sessionsApi', () => ({ getSessions: jest.fn() }));
jest.mock('@/services/bookingsApi', () => ({ getBookings: jest.fn().mockResolvedValue([]) }));

async function show() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  await render(
    <QueryClientProvider client={client}>
      <SessionsScreen />
    </QueryClientProvider>,
  );
}

test('shows data', async () => {
  jest.mocked(getSessions).mockResolvedValue([{
    id: 1, subject: 'Physics', tutor: 'Carlo', category: 'Science', description: 'd',
    day: 'Wed', start_time: '10:00', end_time: '11:30', room: 'R', lat: 8, lng: 124, seats: 4, color: '#000',
  }]);
  await show();
  expect(await screen.findByText('Physics')).toBeTruthy();
}, 20000);

test('shows an error', async () => {
  jest.mocked(getSessions).mockRejectedValue(new Error('offline'));
  await show();
  expect(await screen.findByText('Could not load sessions.')).toBeTruthy();
});