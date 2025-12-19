import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from "react-native";
import { useState } from "react";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

// OAuth Google (Spring Boot)
const GOOGLE_AUTH_URL =
  "https://indefatigable-tannaitic-melody.ngrok-free.dev/oauth2/authorization/google";

export default function GoogleButton() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      if (Platform.OS === "ios") {
        // ✅ iOS
        await WebBrowser.openAuthSessionAsync(
          GOOGLE_AUTH_URL,
          "mobile://oauth-redirect"
        );
      } else {
        // ✅ Android
        await WebBrowser.openBrowserAsync(GOOGLE_AUTH_URL);
      }
    } catch (err) {
      console.error("Google login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>Hoặc</Text>
        <View style={styles.line} />
      </View>

      {/* Button */}
      <Pressable
        onPress={handleGoogleLogin}
        disabled={loading}
        style={[styles.button, loading && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator />
        ) : (
          <>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.text}>Đăng nhập với Google</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    marginHorizontal: 12,
    color: "#6b7280",
    fontSize: 14,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  disabled: {
    opacity: 0.6,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: "700",
    marginRight: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
});
