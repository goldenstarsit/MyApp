import { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";

import { getVisibleItems } from "../database/items";
import type { Item } from "../types/item";
import { theme } from "../theme/theme";
import type { DashboardNavigationProp } from "../navigation/types";

export default function DashboardScreen({
  navigation,
}: { navigation: DashboardNavigationProp }) {

  const [items, setItems] = useState<Item[]>([]);

  function loadItems() {
    setItems(getVisibleItems());
  }

  useEffect(() => {
    loadItems();

    const unsubscribe = navigation.addListener(
      "focus",
      loadItems
    );

    return unsubscribe;
  }, [navigation]);

  const previewItems = items.slice(0, 5);
  const remaining = items.length - previewItems.length;

  return (
    <ScreenContainer>

      <View style={styles.header}>
        <AppText style={styles.title}>
          راشن مینیجر
        </AppText>

        <AppText style={styles.subtitle}>
          کل آئٹمز: {items.length}
        </AppText>
      </View>

      <View style={styles.card}>

        {items.length === 0 ? (

          <AppText style={styles.empty}>
            ابھی کوئی آئٹم موجود نہیں
          </AppText>

        ) : (

          <>
            {previewItems.map((item) => (
              <View
                key={item.id}
                style={styles.item}
              >
                <AppText>
                  {item.name} - {item.measurement}
                </AppText>
              </View>
            ))}

            {remaining > 0 && (
              <AppText style={styles.more}>
                مزید {remaining} آئٹمز موجود ہیں
              </AppText>
            )}
          </>

        )}

      </View>

      <AppButton
        title="نیا آئٹم شامل کریں"
        onPress={() => navigation.navigate("AddItem")}
      />

      <AppButton
        title="تمام آئٹمز دیکھیں"
        onPress={() => navigation.navigate("ItemListing")}
      />

    </ScreenContainer>
  );
}

const styles = StyleSheet.create({

  header: {
    alignItems: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 38,
  },

  subtitle: {
    fontSize: 26,
    color: theme.colors.textLight,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.large,
    padding: 15,
    marginBottom: 20,
  },

  item: {
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
  },

  more: {
    marginTop: 12,
    textAlign: "center",
    color: theme.colors.textLight,
  },

  empty: {
    textAlign: "center",
  },

});