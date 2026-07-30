import {
  useEffect,
  useState,
} from "react";

import {
  View,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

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

export default function ItemListingScreen({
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


  function removeItem(id: number) {

    Alert.alert(
      "تصدیق",
      "کیا آپ یہ آئٹم حذف کرنا چاہتے ہیں؟",
      [
        {
          text: "نہیں",
        },
        {
          text: "ہاں",
          onPress: () => {
            deleteItem(id);
            loadItems();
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
                style={styles.hide}
                onPress={() => {

                  const month =
                    new Date()
                      .toISOString()
                      .slice(0, 7);

                  hideItem(
                    item.id,
                    month
                  );

                  loadItems();

                }}
              >

                <AppText style={styles.actionText}>
                  چھپائیں
                </AppText>

              </Pressable>


              <Pressable
                style={styles.delete}
                onPress={() =>
                  removeItem(item.id)
                }
              >

                <AppText style={styles.actionText}>
                  حذف کریں
                </AppText>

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
    gap: 10,
    marginTop: 15,
  },


  hide: {
    flex: 1,
    backgroundColor: theme.colors.secondary,
    padding: 10,
    borderRadius: theme.radius.small,
    alignItems: "center",
  },


  delete: {
    flex: 1,
    backgroundColor: theme.colors.danger,
    padding: 10,
    borderRadius: theme.radius.small,
    alignItems: "center",
  },


  actionText: {
    color: "#FFFFFF",
    fontSize: 22,
  },


  empty: {
    textAlign: "center",
    marginTop: 50,
  },

});
