import { useEffect } from "react";
import { SafeAreaView, Text } from "react-native";
import { useFonts } from "expo-font";

import { configureRTL } from "./src/utils/rtl";
import { initializeDatabase } from "./src/database/database";
import { resetHiddenItemsForNewMonth } from "./src/database/items";

export default function App() {
  const [fontsLoaded] = useFonts({
    JameelNooriNastaleeq: require("./src/assets/fonts/JameelNooriNastaleeq.ttf"),
  });

  useEffect(() => {
    configureRTL();
    initializeDatabase();
    resetHiddenItemsForNewMonth();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontFamily: "JameelNooriNastaleeq",
          fontSize: 30,
        }}
      >
        راشن مینیجر
      </Text>
    </SafeAreaView>
  );
}
