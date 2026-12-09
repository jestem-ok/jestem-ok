import { View,
         Pressable,
         Text,
         StyleSheet
} from 'react-native'

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function RolePickerDemo() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 }]}
    >
      <View style={[styles.header, { paddingTop: insets.top + 16 }, styles.content]}>
        <Text style={styles.appName}>Jestem OK</Text>
      </View>
      <View style={[styles.pickerContainer, { padding: 24 }]}>
        <Text style={[styles.header, styles.title ]}> Wybór roli (Demo) </Text>
        <View style={{ flexDirection: "row", gap: 16, marginTop: 16 }}>
        <Pressable
          style={[styles.buttonBox]}
          onPress={() => router.push("/caregiver")}
          >
            <Text style={[styles.subtitle]}> Bliski </Text>
          </Pressable>
        <Pressable
          style={[styles.buttonBox]}
          onPress={() => router.push("/senior")}
          >
            <Text style={[styles.subtitle]} > Senior </Text>
        </Pressable>
        </View>
      </View>
  </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f6f2",
  },
  pickerContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    marginHorizontal: "8%",
    marginTop: "40%",
    marginBottom: "90%",
    borderColor: "#e6e4de",
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  buttonBox: {
    backgroundColor: "#eeeeee",
    paddingVertical: 24,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e6e4de",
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
  footer: {
    textAlign: "center",
    color: "#555555",
    fontSize: 13,
    marginTop: 12,
  },
});
