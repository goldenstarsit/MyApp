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


  return (
    <ScreenContainer>

      <View style={styles.header}>
        <AppText style={styles.title}>
          آئٹمز کی فہرست
        </AppText>
      </View>


      {items.length === 0 ? (

        <AppText style={styles.empty}>
          کوئی آئٹم موجود نہیں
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


            <View style={styles.actions}>

              <Pressable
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
                <AppText style={styles.icon}>
                  👁
                </AppText>
              </Pressable>


              <Pressable
                onPress={() => {

                  deleteItem(item.id);

                  loadItems();

                }}
              >
                <AppText style={styles.icon}>
                  🗑
                </AppText>
              </Pressable>


            </View>

          </View>

        ))

      )}


      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate("Dashboard")
        }
      >

        <AppText style={styles.buttonText}>
          ڈیش بورڈ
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
    fontSize: 34,
  },


  empty: {
    textAlign: "center",
    marginTop: 50,
  },


  row: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },


  actions: {
    flexDirection: "row-reverse",
    gap: 15,
  },


  icon: {
    fontSize: 28,
  },


  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },


  buttonText: {
    color: "#ffffff",
    fontSize: 24,
  },

});
