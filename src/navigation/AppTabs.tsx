import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useBookings } from '@/hooks/useBookings';
import { MyBookingsScreen } from '@/screens/MyBookingsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { TabParamList } from '@/navigation/types';

const Tab = createBottomTabNavigator<TabParamList>();
const icons = { Sessions: 'people', MyBookings: 'checkmark-circle', Profile: 'person' } as const;

export function AppTabs() {
  const { data: bookings = [] } = useBookings();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#1E1B5E' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#1E1B5E',
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} />,
      })}>
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{ title: 'TutorHub' }} />
      <Tab.Screen name="MyBookings" component={MyBookingsScreen}
        options={{ title: 'My Bookings', tabBarBadge: bookings.length || undefined }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}