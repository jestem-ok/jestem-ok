import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import { MOCK_SCENARIOS } from "./mockData";

export default function useSeniorStatuses() {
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

  return {
    seniors,
    refreshing,
    refreshStatuses,
  };
}
