import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = { score: number };

export default function ScoreBadge({ score }: Props) {
  const color =
    score >= 80 ? "#16a34a" : score >= 60 ? "#f97316" : "#ef4444";

  return (
    <View style={[styles.container, { borderColor: color }]}>
      <Text style={[styles.score, { color }]}>{score}</Text>
      <Text style={styles.label}>Swing Score</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 2,
    alignItems: "center"
  },
  score: {
    fontSize: 24,
    fontWeight: "700"
  },
  label: {
    fontSize: 12,
    color: "#6b7280"
  }
});
