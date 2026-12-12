import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Caregiver() {
  async function back() {
    await AsyncStorage.removeItem("mode");
    router.replace("/");
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 20 }}>
      <Text style={{ fontSize: 24 }}>Tryb opiekuna</Text>
      <Pressable onPress={back}>
        <Text style={{ color: "red" }}>Wróć</Text>
      </Pressable>
    </View>
  );
}