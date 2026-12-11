import { Stack } from "expo-router";

export default function DemoLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="demo"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
