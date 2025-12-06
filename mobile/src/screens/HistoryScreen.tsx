import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import SwingCard from "@components/SwingCard";
import { SwingAnalysis } from "@types";

const MOCK_HISTORY: SwingAnalysis[] = [];

export default function HistoryScreen() {
  const [history] = useState<SwingAnalysis[]>(MOCK_HISTORY);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>History</Text>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16 }}>
        {history.length === 0 ? (
          <Text style={styles.empty}>
            Your analyzed swings will show up here.
          </Text>
        ) : (
          history.map((item) => (
            <SwingCard key={item.swingId} item={item} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617", paddingTop: 16 },
  header: {
    fontSize: 20,
    fontWeight: "700",
    color: "#e5e7eb",
    paddingHorizontal: 16,
    marginBottom: 8
  },
  empty: {
    paddingTop: 16,
    color: "#9ca3af"
  }
});
