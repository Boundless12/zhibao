import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../src/constants/theme';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: any) {
    console.error('Root Error Boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#FDF8F4' }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#D4837A', marginBottom: 12 }}>
            应用加载出错
          </Text>
          <Text style={{ fontSize: 14, color: '#8C7C6B', textAlign: 'center' }}>
            {this.state.error?.message}
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

const RootView = Platform.OS === 'web'
  ? View
  : GestureHandlerRootView;

const rootStyle = StyleSheet.create({
  root: { flex: 1 },
});

const animConfig = Platform.OS === 'web'
  ? {}
  : { animation: 'slide_from_right' as const };

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <RootView style={rootStyle.root}>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.background },
              ...animConfig,
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="tips/[id]"
              options={{
                presentation: 'card',
                ...animConfig,
              }}
            />
            <Stack.Screen
              name="statistics"
              options={{
                presentation: 'card',
                animation: Platform.OS === 'web' ? undefined : 'slide_from_bottom',
              }}
            />
          </Stack>
        </RootView>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
