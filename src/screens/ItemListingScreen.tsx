import {
  useEffect,
  useState,
} from "react";

import {
  View,
  Pressable,
  StyleSheet,
  Alert,
  ToastAndroid,
  Platform,
} from "react-native";

import Icon from "react-native-vector-icons/MaterialIcons";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";

import {
  getVisibleItems,
  hideItem,
  deleteItem,
} from "../database/items";

import type { Item } from "../types/item";
import { theme } from "../theme/theme";
import type { ItemListingNavigationProp } from "../navigation/types";

export default function ItemListingScreen({
  navigation,
}: { navigation: ItemListingNavigationProp }) {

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

  function removeItem(id: number) {
    Alert.alert(
      "تصدیق",
      "کیا آپ یہ آئٹم حذف کرنا چاہتے ہیں؟",
      [
        {
          text: "نہیں",
          style: "cancel",
        },
        {
          text: "ہاں",
          style: "destructive",
          onPress: () => {
            try {

              deleteItem(id);
              loadItems();

              if (Platform.OS === "android") {
                ToastAndroid.show(
                  "آئٹم کامیابی سے حذف کر دیا گیا",
                  ToastAndroid.SHORT
                );
              }

            } catch {

              Alert.alert(
                "غلطی",
                "آئٹم حذف نہیں ہو سکا"
              );

            }
          },
        },
      ]
    );
  }

  return (
    <ScreenContainer>

      <AppText style={styles.title}>
        آئٹمز کی فہرست
      </AppText>

      {items.length === 0 ? (

        <AppText style={styles.empty}>
          کوئی آئٹم موجود نہیں
        </AppText>

      ) : (

        items.map((item) => (

          <View
            key={item.id}
            style={styles.card}
          >

            <AppText style={styles.name}>
              {item.name}
            </AppText>

            <AppText>
              پیمائش: {item.measurement}
            </AppText>

            <View style={styles.actions}>

              <Pressable
                style={styles.iconButton}
                onPress={() => {

                  try {

                    hideItem(item.id);

                    loadItems();

                    if (Platform.OS === "android") {
                      ToastAndroid.show(
                        "آئٹم کامیابی سے چھپا دیا گیا",
                        ToastAndroid.SHORT
                      );
                    }

                  } catch {

                    Alert.alert(
                      "غلطی",
                      "آئٹم نہیں چھپایا جا سکا"
                    );

                  }

                }}
              >
                <Icon
                  name="visibility-off"
                  size={26}
                  color={theme.colors.secondary}
                />
              </Pressable>

              <Pressable
                style={styles.iconButton}
                onPress={() =>
                  removeItem(item.id)
                }
              >
                <Icon
                  name="delete"
                  size={26}
                  color={theme.colors.danger}
                />
              </Pressable>

            </View>

          </View>

        ))

      )}

      <AppButton
        title="ڈیش بورڈ"
        onPress={() =>
          navigation.navigate("Dashboard")
        }
      />

    </ScreenContainer>
  );
}

const styles = StyleSheet.create({

  title: {
    textAlign: "center",
    fontSize: 36,
    marginBottom: 20,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.large,
    padding: 15,
    marginBottom: 15,
  },

  name: {
    fontSize: 28,
  },

  actions: {
    flexDirection: "row-reverse",
    justifyContent: "flex-start",
    marginTop: 15,
    gap: 12,
  },

  iconButton: {
    padding: 8,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
  },

});