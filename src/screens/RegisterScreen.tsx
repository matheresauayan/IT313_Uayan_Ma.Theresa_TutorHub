import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { signUp } from '@/services/authApi';

export function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email.');
    if (password.length < 6) return setError('Password needs at least 6 characters.');
    if (password !== confirm) return setError('Passwords do not match.');
    setError('');
    setBusy(true);
    try {
      await signUp(email, password);
    } catch {
      setError('Could not create the account. Try another email.');
      setBusy(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
      <FormField label="Email" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <FormField label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry error={error} />
      <PrimaryButton title="Register" onPress={submit} disabled={busy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 8 },
});