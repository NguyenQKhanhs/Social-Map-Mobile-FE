import { Stack } from "expo-router";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { WebSocketProvider } from "@/contexts/WebSocketContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <WebSocketProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="auth" />
          <Stack.Screen name="oauth-redirect" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </WebSocketProvider>
    </ThemeProvider>
  );
}
