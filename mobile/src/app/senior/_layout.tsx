import { Stack } from "expo-router";

export default function SeniorLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false}} // Disabled because it causes double top bar
      />
    </Stack>
  );
}
