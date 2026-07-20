
src/app/index.tsx

import { Redirect } from 'expo-router';

import { useAuthActions } from '@/features/auth/hooks/useAuthActions';
import { useAppBootstrap } from '@/features/bootstrap/hooks/useAppBootstrap';

export default function IndexRoute() {
  const { isReady, hasSeenWelcome } = useAppBootstrap();
  const { session, user } = useAuthActions();

  if (!isReady) {
    return null;
  }

  if (!hasSeenWelcome) {
    return <Redirect href="/welcome" />;
  }

  if (!session) {
    return <Redirect href="/sign-in" />;
  }

  if (!user?.onboardingCompleted) {
    return <Redirect href="/select-role" />;
  }

  return <Redirect href="/home" />;
}