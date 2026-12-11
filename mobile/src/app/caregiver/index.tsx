import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import useSeniorStatuses from "../../features/caregiver/useSeniorStatuses";
import SeniorStatusCard from "../../features/caregiver/SeniorStatusCard";

export default function CaregiverHomeScreen() {
  const { seniors, refreshing, refreshStatuses } = useSeniorStatuses();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 40,
        },
      ]}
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
