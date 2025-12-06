import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SwingAnalysis } from "@types";

type Props = {
  item: SwingAnalysis;
  onPress?: () => void;
};

export default function SwingCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.score}>{item.score}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Swing #{item.swingId.slice(0, 5)}</Text>
          <Text style={styles.date}>
            {new Date(item.createdAt).toLocaleString()}
          </Text>
        </View>
      </View>
      {item.errors.length > 0 && (
        <Text style={styles.errors}>
          Issues: {item.errors.join(", ").replace(/_/g, " ")}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#111827",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1f2937"
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4
  },
  score: {
    fontSize: 32,
    fontWeight: "800",
    marginRight: 16,
    color: "#22c55e"
  },
  title: {
    fontSize: 16,
    color: "#e5e7eb",
    fontWeight: "600"
  },
  date: {
    fontSize: 12,
    color: "#9ca3af"
  },
  errors: {
    marginTop: 4,
    fontSize: 12,
    color: "#fbbf24"
  }
});
