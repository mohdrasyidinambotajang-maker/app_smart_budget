import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { TransactionContext } from "@/contexts/TransactionContext";
import { AuthContext, useAuth } from "@/contexts/AuthContext";
import { LanguageContext } from "@/contexts/LanguageContext";

// app/_layout.tsx or App.tsx
import { LanguageContext } from '@/contexts/LanguageContext';

export default function RootLayout() {
  return (
    <LanguageContext.Provider>
      {/* Your app content */}
    </LanguageContext.Provider>
  );
}
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const { isAuthenticated, isInitialized } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isInitialized) return;

    const inAuthGroup = segments[0] === 'login';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/login');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isInitialized, segments, router]);

  if (!isInitialized) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="add" 
        options={{ 
          presentation: "modal",
          headerShown: false,
        }} 
      />
      <Stack.Screen name="assets" options={{ headerShown: true }} />
      <Stack.Screen name="liabilities" options={{ headerShown: true }} />
      <Stack.Screen name="income" options={{ headerShown: true }} />
      <Stack.Screen name="expenses" options={{ headerShown: true }} />
      <Stack.Screen name="assets-report" options={{ headerShown: true }} />
      <Stack.Screen name="liabilities-report" options={{ headerShown: true }} />
      <Stack.Screen name="income-report" options={{ headerShown: true }} />
      <Stack.Screen name="expenses-report" options={{ headerShown: true }} />
      <Stack.Screen name="financial-statement" options={{ headerShown: true }} />
      <Stack.Screen name="balance-sheet" options={{ headerShown: true }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext>
        <AuthContext>
          <TransactionContext>
            <GestureHandlerRootView>
              <RootLayoutNav />
            </GestureHandlerRootView>
          </TransactionContext>
        </AuthContext>
      </LanguageContext>
    </QueryClientProvider>
  );
}
