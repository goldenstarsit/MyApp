import { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";

import { configureRTL } from "./src/utils/rtl";
import { initializeDatabase } from "./src/database/database";
import { resetHiddenItemsForNewMonth } from "./src/database/items";

import DashboardScreen from "./src/screens/DashboardScreen";
import AddItemScreen from "./src/screens/AddItemScreen";
import ItemListingScreen from "./src/screens/ItemListingScreen";

const Stack = createNativeStackNavigator();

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
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />
        <Stack.Screen
          name="AddItem"
          component={AddItemScreen}
        />
        <Stack.Screen
          name="ItemListing"
          component={ItemListingScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
