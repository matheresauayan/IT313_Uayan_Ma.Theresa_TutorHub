import * as Location from 'expo-location';
import { TutorSession } from '@/types/tutoring';

export async function getPosition() {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) return null;
  const position = await Location.getCurrentPositionAsync({});
  return position.coords;
}

const reminders = new Map<number, string>();

export const hasReminder = (sessionId: number) => reminders.has(sessionId);

export async function toggleReminder(session: TutorSession) {
  const Notifications = await import('expo-notifications');
  const current = reminders.get(session.id);
  if (current) {
    await Notifications.cancelScheduledNotificationAsync(current);
    reminders.delete(session.id);
    return false;
  }
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false,
    }),
  });
  await Notifications.setNotificationChannelAsync('default', {
    name: 'Reminders', importance: Notifications.AndroidImportance.HIGH,
  });
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) throw new Error('denied');
  const id = await Notifications.scheduleNotificationAsync({
    content: { title: session.subject, body: `Session in ${session.room}` },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: 'default' },
  });
  reminders.set(session.id, id);
  return true;
}