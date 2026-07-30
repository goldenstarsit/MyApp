import { ReactNode } from "react";
import {
  View,
  StyleSheet,
} from "react-native";

import { theme } from "../theme/theme";

interface Props {
  children: ReactNode;
}

export default function ScreenContainer({
  children,
}: Props) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    direction: "rtl",
    padding: 20,
  },
});
