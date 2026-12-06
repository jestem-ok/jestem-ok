
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AppState,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import SeniorStatusCard from "../features/caregiver/SeniorStatusCard";
import { MOCK_SCENARIOS } from "../features/caregiver/mockData";

export default function CaregiverHomeScreen() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const seniors = MOCK_SCENARIOS[scenarioIndex];

  const refreshStatuses = useCallback(() => {
    setRefreshing(true);

    setScenarioIndex((currentIndex) => {
      return (currentIndex + 1) % MOCK_SCENARIOS.length;
    });

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextAppState) => {
        if (
          appState.current?.match(/inactive|background/) &&
          nextAppState === "active"
        ) {
          refreshStatuses();
        }

        appState.current = nextAppState;
      },
    );

    return () => subscription.remove();
  }, [refreshStatuses]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refreshStatuses}
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.appName}>Jestem OK</Text>
        <Text style={styles.title}>Twoi bliscy</Text>
        <Text style={styles.subtitle}>
          Status potwierdzenia na dziś
        </Text>
      </View>

      <View style={styles.list}>
        {seniors.map((senior) => (
          <SeniorStatusCard
            key={senior.id}
            senior={senior}
          />
        ))}
      </View>

      <Text style={styles.footer}>
        Dane demonstracyjne
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f6f2",
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
  },
  appName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#256a47",
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#26302b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555555",
  },
  list: {
    gap: 4,
  },
  footer: {
    textAlign: "center",
    color: "#555555",
    fontSize: 13,
    marginTop: 12,
  },
});
