import {
  useEffect,
  useState,
} from "react";

import {
  View,
  Pressable,
  StyleSheet,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import { getVisibleItems } from "../database/items";
import type { Item } from "../types/item";
import { theme } from "../theme/theme";

export default function DashboardScreen({
  navigation,
}: any) {

  const [items, setItems] = useState<Item[]>([]);

  function loadItems() {
    setItems(getVisibleItems());
  }

  useEffect(() => {
    const unsubscribe =
      navigation.addListener(
        "focus",
        loadItems
      );

    return unsubscribe;
  }, [navigation]);

  return (
    <ScreenContainer>

      <View style={styles.header}>
        <AppText style={styles.title}>
          راشن مینیجر
        </AppText>
      </View>

      <View style={styles.list}>

        {items.length === 0 ? (

          <AppText style={styles.empty}>
            ابھی کوئی آئٹم موجود نہیں
          </AppText>

        ) : (

          items.map((item) => (

            <View
              key={item.id}
              style={styles.row}
            >
              <AppText>
                {item.name} - {item.measurement}
              </AppText>
            </View>

          ))

        )}

      </View>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate("AddItem")
        }
      >
        <AppText style={styles.buttonText}>
          نیا آئٹم شامل کریں
        </AppText>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate("ItemListing")
        }
      >
        <AppText style={styles.buttonText}>
          تمام آئٹمز دیکھیں
        </AppText>
      </Pressable>

    </ScreenContainer>
  );
}

const styles = StyleSheet.create({

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 36,
  },

  list: {
    flex: 1,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
  },

  row: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 24,
  },

});
