import {
  Pressable,
  StyleSheet,
} from "react-native";

import AppText from "./AppText";
import { theme } from "../theme/theme";

interface Props {
  title: string;
  onPress: () => void;
  variant?: "primary" | "danger";
}

export default function AppButton({
  title,
  onPress,
  variant = "primary",
}: Props) {

  return (
    <Pressable
      style={[
        styles.button,
        variant === "danger" && styles.danger,
      ]}
      onPress={onPress}
    >
      <AppText style={styles.text}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: theme.radius.medium,
    alignItems: "center",
    marginTop: 10,
  },

  danger: {
    backgroundColor: theme.colors.danger,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 24,
  },

});
