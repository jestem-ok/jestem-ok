import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Redirect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [mode, setMode] = useState<string | null>();

  useEffect(() => {
    AsyncStorage.getItem("mode").then(setMode);
  }, []);

  function choose(value: string) {
    AsyncStorage.setItem("mode", value);
    setMode(value);
  }

  if (mode === undefined) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (mode) return <Redirect href={mode === "senior" ? "/senior" : "/caregiver"} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kim jesteś?</Text>
      <Pressable style={styles.button} onPress={() => choose("senior")}>
        <Text style={styles.buttonText}>Jestem seniorem</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => choose("caregiver")}>
        <Text style={styles.buttonText}>Jestem opiekunem</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 20 },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  button: { minHeight: 72, borderRadius: 16, backgroundColor: "#1E6FD9", justifyContent: "center" },
  buttonText: { color: "white", fontSize: 22, fontWeight: "600", textAlign: "center" },
});