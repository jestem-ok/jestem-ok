import { Stack } from "expo-router";

export default function CaregiverLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }} //  disabled because it causes double top bar
      />
    </Stack>
  );
}
