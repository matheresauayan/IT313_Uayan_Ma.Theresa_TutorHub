import * as ImagePicker from 'expo-image-picker';
import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';
import { useProfileStore } from '@/store/useProfileStore';

const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1] };

export function ProfileScreen() {
  const { session } = useAuth();
  const photo = useProfileStore((s) => s.photo);
  const setPhoto = useProfileStore((s) => s.setPhoto);

  function save(result: ImagePicker.ImagePickerResult) {
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  async function choose() {
    save(await ImagePicker.launchImageLibraryAsync(options));
  }

  async function take() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.granted) return save(await ImagePicker.launchCameraAsync(options));
    if (permission.canAskAgain) return Alert.alert('Camera', 'Camera access is needed to take a photo.');
    Alert.alert('Camera blocked', 'Allow the camera in Settings.', [
      { text: 'Cancel' },
      { text: 'Open Settings', onPress: () => Linking.openSettings() },
    ]);
  }

  return (
    <View style={styles.screen}>
      {photo ? <Image source={{ uri: photo }} style={styles.photo} /> : <Text>No photo</Text>}
      <Text>{session?.user.email}</Text>
      <PrimaryButton title="Choose photo" onPress={choose} />
      <PrimaryButton title="Take photo" onPress={take} />
      <PrimaryButton title="Log out" onPress={() => signOut().catch(() => Alert.alert('Could not log out.'))} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 12, alignItems: 'center' },
  photo: { width: 140, height: 140, borderRadius: 70 },
});