import {
  useState,
} from "react";

import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import { theme } from "../theme/theme";

export default function AddItemScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [measurement, setMeasurement] = useState("");

  return (
    <ScreenContainer>

      <View style={styles.header}>
        <AppText style={styles.title}>
          نیا آئٹم شامل کریں
        </AppText>
      </View>

      <TextInput
        style={styles.input}
        placeholder="آئٹم کا نام"
        value={name}
        onChangeText={setName}
        textAlign="right"
      />

      <TextInput
        style={styles.input}
        placeholder="پیمائش"
        value={measurement}
        onChangeText={setMeasurement}
        textAlign="right"
      />

      <View style={styles.buttons}>

        <Pressable
          style={styles.saveButton}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <AppText style={styles.buttonText}>
            محفوظ کریں
          </AppText>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <AppText style={styles.buttonText}>
            منسوخ کریں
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
    fontSize: 34,
  },

  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    fontFamily: theme.fonts.regular,
    fontSize: 24,
    backgroundColor: "#ffffff",
  },

  buttons: {
    gap: 15,
    marginTop: 20,
  },

  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 24,
  },
});
