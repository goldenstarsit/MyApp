import {
  View,
  Pressable,
  StyleSheet,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import { theme } from "../theme/theme";

export default function DashboardScreen({ navigation }: any) {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <AppText style={styles.title}>
          راشن مینیجر
        </AppText>
      </View>

      <View style={styles.content}>
        <AppText style={styles.empty}>
          ابھی کوئی آئٹم موجود نہیں
        </AppText>
      </View>

      <View style={styles.buttons}>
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
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 36,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    fontSize: 24,
  },

  buttons: {
    gap: 15,
  },

  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 24,
  },
});
