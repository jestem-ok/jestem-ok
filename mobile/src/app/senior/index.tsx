import {ScrollView, Text,} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SeniorHomeScreen() {
  const insets = useSafeAreaInsets()
  return (
    <ScrollView contentContainerStyle={{ paddingTop: insets.top + 16 }}>
      <Text>
        Ekran seniora
      </Text>
    </ScrollView>
  );
}
