import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { analyzeSwing } from "@api/client";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Record">;

export default function RecordScreen({ navigation }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [processing, setProcessing] = useState(false);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>We need camera access to record swings.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => requestPermission()}
        >
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleRecord = async () => {
    if (!cameraRef.current) return;
    setIsRecording(true);
    try {
      const video = await cameraRef.current.recordAsync({
        maxDuration: 8
      });
      setIsRecording(false);
      setProcessing(true);

      // In a real app, upload `video.uri` and get real videoId
      const fakeVideoId = video.uri;

      const result = await analyzeSwing(fakeVideoId);
      setProcessing(false);
      navigation.replace("Analysis", { result });
    } catch (e) {
      console.error(e);
      setIsRecording(false);
      setProcessing(false);
    }
  };

  const handleStop = () => {
    if (!cameraRef.current) return;
    cameraRef.current.stopRecording();
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} />

      <View style={styles.bottomPanel}>
        {processing ? (
          <>
            <ActivityIndicator color="#22c55e" />
            <Text style={styles.text}>Analyzing your swing...</Text>
          </>
        ) : isRecording ? (
          <>
            <Text style={styles.text}>Recording swing...</Text>
            <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
              <Text style={styles.stopText}>Stop</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.text}>
              Position the golfer in frame and tap record.
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleRecord}>
              <Text style={styles.buttonText}>Record</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1 },
  bottomPanel: {
    padding: 16,
    backgroundColor: "#020617",
    alignItems: "center"
  },
  text: { color: "#e5e7eb", marginBottom: 8 },
  button: {
    backgroundColor: "#22c55e",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999
  },
  buttonText: {
    color: "#022c22",
    fontWeight: "700"
  },
  stopButton: {
    backgroundColor: "#ef4444",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999
  },
  stopText: { color: "#fee2e2", fontWeight: "700" }
});
