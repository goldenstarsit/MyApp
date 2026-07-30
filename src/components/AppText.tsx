import {
  Text,
  TextStyle,
} from "react-native";

import { ReactNode } from "react";

import { theme } from "../theme/theme";

interface Props {
  children: ReactNode;
  style?: TextStyle;
}

export default function AppText({
  children,
  style,
}: Props) {
  return (
    <Text
      style={[
        {
          fontFamily: theme.fonts.regular,
          textAlign: "right",
          fontSize: 24,
          color: theme.colors.text,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
