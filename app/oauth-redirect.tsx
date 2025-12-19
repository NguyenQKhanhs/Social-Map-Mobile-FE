import { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OAuth2RedirectScreen() {
  const router = useRouter();
  const { token, socket_user_id, socket_sv } = useLocalSearchParams<{
    token?: string;
    socket_user_id?: string;
    socket_sv?: string;
  }>();

  useEffect(() => {
    const handleLogin = async () => {
      if (!token) {
        console.warn("❌ OAuth failed: missing token");
        router.replace("/auth");
        return;
      }

      // Lưu thông tin đăng nhập
      await AsyncStorage.multiSet([
        ["token", token],
        ["socket_user_id", socket_user_id ?? ""],
        ["socket_sv", socket_sv ?? ""],
      ]);

      console.log("✅ OAuth success → redirect to tabs");

      // 🚀 VỀ HOME
      router.replace("/(tabs)");
    };

    handleLogin().catch((err) => {
      console.error("OAuth redirect error:", err);
      router.replace("/auth");
    });
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.text}>Đang đăng nhập...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
  text: {
    marginTop: 16,
    color: "#4b5563",
    fontSize: 14,
  },
});
