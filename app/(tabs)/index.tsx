import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
} from "react-native";

import MapBox from "@/components/map/MapBox";
import CameraCapture from "@/components/camera/CameraCapture";
import { useWebSocket } from "@/contexts/WebSocketContext";

export default function HomeScreen() {
  const { logout, isConnected } = useWebSocket();

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const handleCapturePhoto = (imageData: string) => {
    setCapturedPhoto(imageData);
    console.log("[Camera] Photo captured:", imageData.substring(0, 50));
  };

  return (
    <View style={styles.container}>
      {/* Map */}
      <MapBox />

      {/* Top Status Bar */}
      <View style={styles.topBar}>
        <View style={styles.status}>
          <View
            style={[
              styles.dot,
              { backgroundColor: isConnected ? "#22c55e" : "#ef4444" },
            ]}
          />
          <Text style={styles.statusText}>
            {isConnected ? "Online" : "Offline"}
          </Text>
        </View>

        <Pressable style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </Pressable>
      </View>

      {/* FAB – Nearby Friends */}
      <Pressable style={styles.fabFriends}>
        <Text style={styles.fabText}>👥</Text>
      </Pressable>

      {/* FAB – Camera */}
      <Pressable
        style={styles.fabCamera}
        onPress={() => setIsCameraOpen(true)}
      >
        <Text style={styles.fabText}>📷</Text>
      </Pressable>

      {/* Captured Photo Preview */}
      {capturedPhoto && (
        <View style={styles.previewBox}>
          <Image source={{ uri: capturedPhoto }} style={styles.previewImage} />
          <Pressable
            style={styles.closePreview}
            onPress={() => setCapturedPhoto(null)}
          >
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>
      )}

      {/* Camera Modal */}
      <CameraCapture
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCapturePhoto}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBar: {
    position: "absolute",
    top: 40,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 12,
    borderRadius: 20,
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 13,
    fontWeight: "500",
  },

  logoutBtn: {
    backgroundColor: "#ef4444",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },

  fabFriends: {
    position: "absolute",
    right: 16,
    top: 120,
    backgroundColor: "#2563eb",
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  fabCamera: {
    position: "absolute",
    right: 16,
    bottom: 32,
    backgroundColor: "#2563eb",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },

  fabText: {
    fontSize: 22,
    color: "#fff",
  },

  previewBox: {
    position: "absolute",
    bottom: 32,
    left: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 6,
    borderRadius: 12,
  },

  previewImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },

  closePreview: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#ef4444",
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
});

