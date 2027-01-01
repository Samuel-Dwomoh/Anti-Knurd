
import { useState, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  Image,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";

import { SafeAreaProvider } from "react-native-safe-area-context";

import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [takingPicture, setTakingPicture] = useState(false);

  const cameraRef = useRef(null);

  const takePicture = async () => {
    if (!cameraRef.current || takingPicture) return;

    try {
      setTakingPicture(true);

      const result = await cameraRef.current.takePictureAsync();

      if (result?.uri) {
        setPhoto(result.uri);
      }
    } catch (error) {
      Alert.alert("Camera Error", error.message);
    } finally {
      setTakingPicture(false);
    }
  };

  // Loading permission
  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  // Request permission
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>
          Camera permission is required to scan.
        </Text>

        <Pressable
          onPress={requestPermission}
          style={styles.permissionButton}
        >
          <Text style={styles.buttonText}>
            Allow Camera
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaProvider style={styles.container}>

      {photo ? (
        <View style={styles.container}>
          <Image
            source={{ uri: photo }}
            style={styles.preview}
            resizeMode="contain"
          />

          <Pressable
            onPress={() => setPhoto(null)}
            style={styles.retakeButton}
          >
            <Text style={styles.buttonText}>
              Take Another Picture
            </Text>
          </Pressable>
        </View>
      ) : (
        <>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            onCameraReady={() => {
              console.log("Camera is ready!");
            }}
            onMountError={(error) => {
              console.log("Camera mount error:", error.message);
              Alert.alert("Camera Error", error.message);
            }}
          />

          <View style={styles.controls}>
            <Pressable
              onPress={takePicture}
              disabled={takingPicture}
              style={styles.captureButton}
            >
              {takingPicture ? (
                <ActivityIndicator color="black" />
              ) : (
                <View style={styles.captureInner} />
              )}
            </Pressable>

            <Text style={styles.instruction}>
              Tap to take picture
            </Text>
          </View>
        </>
      )}

    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  camera: {
    flex: 1,
    width: "100%",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },

  permissionText: {
    fontSize: 17,
    marginBottom: 20,
    color: "black",
  },

  permissionButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

  controls: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    alignItems: "center",
  },

  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: "white",
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  captureInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "white",
  },

  instruction: {
    color: "white",
    marginTop: 12,
    fontSize: 15,
  },

  preview: {
    flex: 1,
    width: "100%",
  },

  retakeButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    margin: 20,
    borderRadius: 12,
  },
});
