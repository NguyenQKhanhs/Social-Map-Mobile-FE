import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";

import WelcomeSection from "@/components/auth/WelcomeSection";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";

type AuthTab = "login" | "signup";

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<AuthTab>("login");

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* Background */}
      <View style={styles.background} />

      {/* Auth Box */}
      <View style={styles.authBox}>
        {/* Welcome */}
        <WelcomeSection />

        {/* Tabs */}
        <View style={styles.tabSwitcher}>
          <Pressable
            onPress={() => setActiveTab("login")}
            style={[
              styles.tabBtn,
              activeTab === "login" && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "login" && styles.activeTabText,
              ]}
            >
              Đăng nhập
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab("signup")}
            style={[
              styles.tabBtn,
              activeTab === "signup" && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "signup" && styles.activeTabText,
              ]}
            >
              Đăng ký
            </Text>
          </Pressable>
        </View>

        {/* Forms */}
        <View style={styles.formContainer}>
          {activeTab === "login" ? (
            <LoginForm />
          ) : (
            <RegisterForm onSwitchToLogin={() => setActiveTab("login")} />
          )}
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#f9fafb",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#eef2ff",
  },
  authBox: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    elevation: 3,
  },
  tabSwitcher: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
    overflow: "hidden",
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#ffffff",
  },
  tabText: {
    fontSize: 16,
    color: "#6b7280",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#111827",
    fontWeight: "600",
  },
  formContainer: {
    marginTop: 8,
  },
});

