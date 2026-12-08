import React from 'react';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

import { AppProvider, useApp } from './src/state';
import { SplashScreen, OnboardingScreen } from './src/screens/start';
import { HomeScreen } from './src/screens/home';
import { DetailsScreen, ExploreScreen, SearchScreen } from './src/screens/discover';
import { LoadingScreen, NoRouteScreen, RouteOverviewScreen, StartPointScreen } from './src/screens/route';
import { FloorTransitionScreen, Last100Screen, MapTabScreen, NavigateScreen } from './src/screens/navigate';
import { ArrivalScreen, CompleteScreen, GuideScreen } from './src/screens/arrival';
import { AccessibilityScreen, ActivityScreen, ProfileScreen } from './src/screens/misc';
import { colors, fonts } from './src/theme';

function Router({ framed }: { framed: boolean }) {
  const { route, tab, toast } = useApp();

  let content: React.ReactNode;
  switch (route.name) {
    case 'splash':
      content = <SplashScreen />;
      break;
    case 'onboarding':
      content = <OnboardingScreen index={(route.params?.index as number) ?? 1} />;
      break;
    case 'search':
      content = <SearchScreen />;
      break;
    case 'details':
      content = <DetailsScreen />;
      break;
    case 'start':
      content = <StartPointScreen />;
      break;
    case 'loading':
      content = <LoadingScreen />;
      break;
    case 'route':
      content = <RouteOverviewScreen />;
      break;
    case 'noroute':
      content = <NoRouteScreen />;
      break;
    case 'navigate':
      content = <NavigateScreen />;
      break;
    case 'transition':
      content = <FloorTransitionScreen />;
      break;
    case 'last100':
      content = <Last100Screen />;
      break;
    case 'arrival':
      content = <ArrivalScreen />;
      break;
    case 'guide':
      content = <GuideScreen />;
      break;
    case 'complete':
      content = <CompleteScreen />;
      break;
    case 'a11y':
      content = <AccessibilityScreen />;
      break;
    case 'tabs':
    default:
      content =
        tab === 'jelajahi' ? (
          <ExploreScreen />
        ) : tab === 'peta' ? (
          <MapTabScreen />
        ) : tab === 'aktivitas' ? (
          <ActivityScreen />
        ) : tab === 'profil' ? (
          <ProfileScreen />
        ) : (
          <HomeScreen />
        );
  }

  return (
    <View style={styles.shell}>
      <View style={[styles.phone, framed ? styles.phoneFramed : styles.phoneFill]}>
        {content}
        {toast ? (
          <View style={styles.toast} accessibilityLiveRegion="polite">
            <View style={styles.toastDot} />
            <Text style={styles.toastText}>{toast.message}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const framed = Platform.OS === 'web' && width >= 430;
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <StatusBar style="light" />
        <Text style={styles.loadingText}>Way2Go</Text>
      </View>
    );
  }

  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Router framed={framed} />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: '#101828', alignItems: 'center', justifyContent: 'center' },
  phone: {
    backgroundColor: colors.bg,
    overflow: 'hidden',
  },
  phoneFill: { flex: 1, width: '100%' },
  phoneFramed: {
    width: 390,
    height: 844,
    borderRadius: 36,
    shadowColor: '#000000',
    shadowOpacity: 0.45,
    shadowRadius: 48,
    shadowOffset: { width: 0, height: 24 },
  },
  loading: { flex: 1, backgroundColor: colors.primary900, alignItems: 'center', justifyContent: 'center' },
  loadingText: { fontFamily: fonts.display, fontSize: 32, color: '#FFFFFF' },
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 56,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: colors.text,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    shadowColor: '#182230',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  toastDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.accent500 },
  toastText: { flex: 1, fontFamily: fonts.medium, fontSize: 12, color: '#FFFFFF' },
});
