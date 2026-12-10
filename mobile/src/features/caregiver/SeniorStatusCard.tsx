import { StyleSheet, Text, View } from "react-native";
import type { Senior } from "./types";

type Props = {
  senior: Senior;
};

function getStatusMessage(senior: Senior): string {
  switch (senior.status) {
    case "confirmed":
      return `${senior.name} ${senior.confirmationVerb} dziś o ${senior.confirmedAt}`;

    case "pending":
      return `${senior.name} jeszcze nie ${senior.confirmationVerb}`;

    case "overdue":
      return `Brak potwierdzenia od ${senior.alertAt}`;
  }
}

const STATUS_CONFIG = {
  confirmed: {
    label: "Potwierdzono dzisiaj",
    icon: "✓",
    color: "#256a47",
    background: "#e3eee6",
  },
  pending: {
    label: "Oczekiwanie na potwierdzenie",
    icon: "◷",
    color: "#555555",
    background: "#eeeeee",
  },
  overdue: {
    label: "Brak potwierdzenia",
    icon: "!",
    color: "#b42318",
    background: "#fde8e7",
  },
};

export default function SeniorStatusCard({ senior }: Props) {
  const status = STATUS_CONFIG[senior.status];

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{senior.name}</Text>

      <View
        style={[
          styles.status,
          { backgroundColor: status.background },
        ]}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: status.color },
          ]}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Text accessible={false} style={styles.icon}>
            {status.icon}
          </Text>
        </View>

        <View style={styles.statusContent}>
          <Text style={[styles.statusTitle, { color: status.color }]}>
            {status.label}
          </Text>

          <Text style={styles.message}>
            {getStatusMessage(senior)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e6e4de",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#26302b",
    marginBottom: 16,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 16,
    gap: 12,
    minHeight: 76,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "700",
  },
  statusContent: {
    flex: 1,
    gap: 4,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  message: {
    fontSize: 14,
    color: "#26302b",
    lineHeight: 20,
  },
});
