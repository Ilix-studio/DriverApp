import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { PhoneOtpFlow } from '@/components/phone-otp-flow';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DemoNotice } from '@/components/ui/demo-notice';
import { Divider } from '@/components/ui/divider';
import { AuthHero } from '@/components/ui/hero';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { appConfig } from '@/config/app-config';
import { space } from '@/constants/tokens';
import { googleConfigured, useGoogleSignIn } from '@/data/google-auth';
import { signIn, signInWithGoogle, signInWithPhone } from '@/data/session';
import { phoneOtpAvailable } from '@/lib/phone-auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const google = useGoogleSignIn();
  const phoneOk = /^[6-9]\d{9}$/.test(phone.trim());

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await action();
      // The root layout swaps to the app (or the review screen) once the session changes.
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Try again.');
      setBusy(false);
    }
  }

  return (
    <Screen
      top={<AuthHero icon="bike" title="Local Mart Driver" subtitle="Deliver fresh produce around town and get paid for every drop." />}>
      <DemoNotice>Any email and password signs you in. Deliveries are samples, not real orders.</DemoNotice>
      {appConfig.useMockData ? (
        <>
          <Button
            label="Continue with demo data"
            icon="arrow-right"
            variant="accent"
            size="lg"
            onPress={() => void run(() => signIn('driver@demo.localmart', 'demo'))}
            loading={busy}
          />
          <Divider label="or sign in with email" />
        </>
      ) : null}

      <Card>
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" placeholder="you@example.com" />
        <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password" />
        {error ? (
          <AppText variant="caption" color="danger" accessibilityRole="alert">
            {error}
          </AppText>
        ) : null}
        <Button
          label="Sign in"
          size="lg"
          onPress={() => void run(() => signIn(email.trim(), password))}
          loading={busy}
          disabled={email.trim() === '' || password === ''}
        />
      </Card>

      {phoneOtpAvailable ? (
        <>
          <Divider label="or use your phone" />
          <Card>
            <TextField label="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" maxLength={10} autoComplete="tel" prefix="+91" placeholder="10 digits" />
            <PhoneOtpFlow phone={phoneOk ? phone.trim() : null} label="Text me a code" disabled={busy} onToken={(idToken) => signInWithPhone(idToken)} />
          </Card>
        </>
      ) : null}
      {googleConfigured ? (
        <Button
          label="Continue with Google"
          variant="secondary"
          disabled={busy || !google.ready}
          onPress={() =>
            void run(async () => {
              const idToken = await google.getFirebaseIdToken();
              if (!idToken) throw new Error('Google sign-in was cancelled.');
              await signInWithGoogle(idToken);
            })
          }
        />
      ) : null}
      <AppText variant="caption" color="textMuted" style={styles.center}>
        New to Local Mart?
      </AppText>
      <Button label="Create a driver account" variant="secondary" disabled={busy} onPress={() => router.push('/signup')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center', marginBottom: -space.sm },
});
