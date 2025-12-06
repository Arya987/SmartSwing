import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SmartSwing</Text>
      <Text style={styles.subtitle}>
        Record your golf swing, get instant feedback, and track progress over
        time.
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate("Record")}
      >
        <Text style={styles.primaryText}>Record New Swing</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("History")}
      >
        <Text style={styles.secondaryText}>View History</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: "center"
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#e5e7eb",
    marginBottom: 12
  },
  subtitle: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 32
  },
  primaryButton: {
    backgroundColor: "#22c55e",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    marginBottom: 12
  },
  primaryText: {
    color: "#022c22",
    fontWeight: "700"
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#4b5563",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center"
  },
  secondaryText: {
    color: "#e5e7eb",
    fontWeight: "600"
  }
});
