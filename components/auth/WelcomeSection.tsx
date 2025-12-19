import { View, Text, StyleSheet } from "react-native";
import React from "react";

const WelcomeSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Locket Map</Text>

      <Text style={styles.subtitle}>
        Kết nối và khám phá thế giới xung quanh bạn
      </Text>

      <View style={styles.featureList}>
        <Text style={styles.featureItem}>• Tìm kiếm bạn bè gần đây</Text>
        <Text style={styles.featureItem}>• Chia sẻ vị trí thời gian thực</Text>
        <Text style={styles.featureItem}>• Khám phá địa điểm mới</Text>
        <Text style={styles.featureItem}>• Tạo nhóm và sự kiện</Text>
      </View>
    </View>
  );
};

export default WelcomeSection;
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  featureList: {
    alignSelf: "stretch",
    paddingHorizontal: 12,
  },
  featureItem: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 8,
  },
});

