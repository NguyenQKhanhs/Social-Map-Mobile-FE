import { Tabs } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { useWebSocket } from "@/contexts/WebSocketContext";
import { Pressable, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function TabsLayout() {
  const { isDark, toggleTheme } = useTheme();
//   const { logout } = useWebSocket();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? "#0f0f0f" : "#ffffff",
        },
        headerTintColor: isDark ? "#ffffff" : "#000000",
        tabBarStyle: {
          backgroundColor: isDark ? "#0f0f0f" : "#ffffff",
        },
        tabBarActiveTintColor: "#ff6fae",
        tabBarInactiveTintColor: isDark ? "#888" : "#999",
        headerRight: () => (
          <View style={{ flexDirection: "row", marginRight: 12 }}>
            {/* Theme toggle */}
            <Pressable onPress={toggleTheme} style={{ marginRight: 16 }}>
              <MaterialIcons
                name={isDark ? "light-mode" : "dark-mode"}
                size={22}
                color={isDark ? "#fff" : "#000"}
              />
            </Pressable>

            {/* Logout */}
            <Pressable onPress={logout}>
              <MaterialIcons name="logout" size={22} color="#ef4444" />
            </Pressable>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Bản đồ",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="map" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Hồ sơ",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Nếu có chat */}
      {/*
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="chat-bubble-outline" color={color} size={size} />
          ),
        }}
      />
      */}

      {/* Nếu có feed */}
      {/*
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feed",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="auto-awesome" color={color} size={size} />
          ),
        }}
      />
      */}
    </Tabs>
  );
}
