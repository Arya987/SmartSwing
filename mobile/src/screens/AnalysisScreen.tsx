import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../AppNavigator";
import ScoreBadge from "@components/ScoreBadge";

type Props = NativeStackScreenProps<RootStackParamList, "Analysis">;

export default function AnalysisScreen({ route }: Props) {
  const { result } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.header}>Swing Analysis</Text>

      <View style={styles.center}>
        <ScoreBadge score={result.score} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Metrics</Text>
        <MetricRow
          label="Backswing plane consistency"
          value={result.metrics.backswingPlaneConsistency}
        />
        <MetricRow
          label="Downswing alignment"
          value={result.metrics.downswingAlignment}
        />
        <MetricRow
          label="Rotation stability"
          value={result.metrics.rotationStability}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detected Issues</Text>
        {result.errors.length === 0 ? (
          <Text style={styles.ok}>No major issues detected 🎯</Text>
        ) : (
          result.errors.map((e) => (
            <Text key={e} style={styles.issue}>
              • {e.replace(/_/g, " ")}
            </Text>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Coaching Tips (Prototype)</Text>
        <Text style={styles.tip}>
          • Focus on steady hip rotation and avoid standing up early during the
          downswing.
        </Text>
        <Text style={styles.tip}>
          • Try slow-motion practice swings, keeping the club on a single plane.
        </Text>
        <Text style={styles.tip}>
          • Film from the down-the-line view for more consistent feedback.
        </Text>
      </View>
    </ScrollView>
  );
}

function MetricRow({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.metricRow}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{(value * 100).toFixed(0)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#e5e7eb",
    marginBottom: 12
  },
  center: { alignItems: "center", marginBottom: 16 },
  section: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1f2937",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12
  },
  sectionTitle: {
    color: "#9ca3af",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4
  },
  metricLabel: { color: "#e5e7eb", fontSize: 13 },
  metricValue: { color: "#22c55e", fontWeight: "700" },
  ok: { color: "#22c55e" },
  issue: { color: "#fbbf24", fontSize: 13 },
  tip: { color: "#9ca3af", fontSize: 13, marginBottom: 4 }
});
