import {
  useState,
} from "react";

import {
  KeyboardAvoidingView,
  Platform,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";

import { addItem } from "../database/items";
import { theme } from "../theme/theme";
import type { AddItemNavigationProp } from "../navigation/types";

export default function AddItemScreen({
  navigation,
}: { navigation: AddItemNavigationProp }) {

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

      <KeyboardAvoidingView
        style={styles.container}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >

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


        <AppButton
          title="محفوظ کریں"
          onPress={save}
        />


        <AppButton
          title="منسوخ کریں"
          variant="danger"
          onPress={() =>
            navigation.goBack()
          }
        />


      </KeyboardAvoidingView>

    </ScreenContainer>

  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
  },


  title: {
    textAlign: "center",
    fontSize: 36,
    marginBottom: 35,
  },


  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.medium,
    padding: 15,
    marginBottom: 20,
    fontFamily: theme.fonts.regular,
    fontSize: 24,
  },

});