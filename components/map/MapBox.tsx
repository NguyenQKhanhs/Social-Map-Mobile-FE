import MapView, { Marker } from "react-native-maps";
import { StyleSheet } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

const CENTER_COORD = {
  latitude: 10.762622,
  longitude: 106.660172,
};

export default function MapBoxComponent() {
  const { isDark } = useTheme();

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        ...CENTER_COORD,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      userInterfaceStyle={isDark ? "dark" : "light"}
    >
      <Marker coordinate={CENTER_COORD} title="Vị trí của bạn" />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
