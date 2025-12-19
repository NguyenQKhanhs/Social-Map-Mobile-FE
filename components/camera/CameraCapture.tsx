import { useEffect, useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  isOpen: boolean;
  onClose?: () => void;
  onCapture?: (imageBase64: string) => void;
};

export default function CameraCapture({
  isOpen,
  onClose,
  onCapture,
}: Props) {
  const cameraRef = useRef<CameraView>(null);

  const [permission, requestPermission] = useCameraPermissions();
  const [cameraType, setCameraType] = useState<CameraType>("front");
  const [isReady, setIsReady] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  /* ======================
     Permissions
  ====================== */
  useEffect(() => {
    if (isOpen && !permission?.granted) {
      requestPermission();
    }
  }, [isOpen]);

  /* ======================
     Capture photo
  ====================== */
  const capturePhoto = useCallback(async () => {
    if (!cameraRef.current || !isReady) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.9,
        base64: true,
        skipProcessing: true,
      });

      if (photo.base64) {
        setCapturedImage(`data:image/jpeg;base64,${photo.base64}`);
      }
    } catch (err) {
      setError("Không thể chụp ảnh");
    }
  }, [isReady]);

  /* ======================
     Retake
  ====================== */
  const retakePhoto = () => {
    setCapturedImage(null);
  };

  /* ======================
     Confirm
  ====================== */
  const confirmCapture = () => {
    if (capturedImage) {
      onCapture?.(capturedImage);
    }
    handleClose();
  };

  /* ======================
     Switch camera
  ====================== */
  const switchCamera = () => {
    setCameraType((prev) =>
      prev === "front" ? "back" : "front"
    );
  };

  /* ======================
     Close
  ====================== */
  const handleClose = () => {
    setCapturedImage(null);
    setError(null);
    setIsReady(false);
    onClose?.();
  };

  if (!isOpen) return null;

  /* ======================
     Permission error
  ====================== */
  if (!permission?.granted) {
    return (
      <Modal visible transparent>
        <View style={styles.permission}>
          <Text style={styles.permissionText}>
            Vui lòng cấp quyền truy cập camera
          </Text>
          <TouchableOpacity onPress={requestPermission} style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Cấp quyền</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  return (
    <Modal visible animationType="slide">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Chụp ảnh</Text>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Camera / Image */}
        <View style={styles.preview}>
          {error ? (
            <View style={styles.center}>
              <Ionicons name="videocam-off" size={48} color="red" />
              <Text style={styles.error}>{error}</Text>
            </View>
          ) : capturedImage ? (
            <Image
              source={{ uri: capturedImage }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <CameraView
              ref={cameraRef}
              style={styles.camera}
              facing={cameraType}
              onCameraReady={() => setIsReady(true)}
            >
              {!isReady && (
                <View style={styles.loading}>
                  <ActivityIndicator size="large" color="#fff" />
                </View>
              )}
            </CameraView>
          )}
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          {capturedImage ? (
            <>
              <TouchableOpacity style={styles.grayBtn} onPress={retakePhoto}>
                <Ionicons name="refresh" size={24} />
                <Text>Chụp lại</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryBtn} onPress={confirmCapture}>
                <Ionicons name="checkmark" size={24} color="#fff" />
                <Text style={styles.primaryText}>Sử dụng</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                disabled={!isReady}
                style={styles.iconBtn}
                onPress={switchCamera}
              >
                <Ionicons name="camera-reverse" size={28} />
              </TouchableOpacity>

              <TouchableOpacity
                disabled={!isReady}
                style={styles.captureBtn}
                onPress={capturePhoto}
              >
                <Ionicons name="camera" size={32} color="#fff" />
              </TouchableOpacity>

              <View style={{ width: 48 }} />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}
