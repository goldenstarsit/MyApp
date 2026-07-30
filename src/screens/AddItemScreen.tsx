import {
  useState,
} from "react";

import {
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import { addItem } from "../database/items";
import { theme } from "../theme/theme";

export default function AddItemScreen({
  navigation,
}: any) {

  const [name, setName] = useState("");
  const [measurement, setMeasurement] = useState("");

  function save() {

    if (!name.trim() || !measurement.trim()) {
      Alert.alert(
        "غلطی",
        "براہ کرم تمام معلومات درج کریں"
      );
      return;
    }

    try {

      addItem({
        name: name.trim(),
        measurement: measurement.trim(),
      });

      navigation.goBack();

    } catch {

      Alert.alert(
        "غلطی",
        "آئٹم محفوظ نہیں ہو سکا"
      );

    }

  }


  return (
    <ScreenContainer>

      <AppText style={styles.title}>
        نیا آئٹم شامل کریں
      </AppText>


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


      <Pressable
        style={styles.save}
        onPress={save}
      >
        <AppText style={styles.buttonText}>
          محفوظ کریں
        </AppText>
      </Pressable>


      <Pressable
        style={styles.cancel}
        onPress={() => navigation.goBack()}
      >
        <AppText style={styles.buttonText}>
          منسوخ کریں
        </AppText>
      </Pressable>


    </ScreenContainer>
  );
}


const styles = StyleSheet.create({

  title: {
    textAlign: "center",
    fontSize: 34,
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    fontFamily: theme.fonts.regular,
    fontSize: 24,
  },

  save: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  cancel: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },

  buttonText: {
    fontSize: 24,
  },

});
