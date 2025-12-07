import React from "react";
import { Text, TextProps, TextStyle, StyleSheet } from "react-native";

type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
type TextColor =
  | "primary"
  | "secondary"
  | "gray"
  | "danger"
  | "success"
  | "black"
  | "white";

const fontSizes: Record<TextSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 28,
};

const textColors: Record<TextColor, string> = {
  primary: "#007AFF",
  secondary: "#FF2D55",
  gray: "#8E8E93",
  danger: "#FF3B30",
  success: "#34C759",
  black: "#000000",
  white: "#FFFFFF",
};

interface BaseTextProps extends TextProps {
  size?: TextSize;
  color?: TextColor;
  style?: TextStyle;
  children: React.ReactNode;
}

const getFontStyle = (weight: "400" | "500" | "700"): TextStyle => ({
  fontWeight: weight,
});

export function RegularText({
  size = "md",
  color = "black",
  style,
  children,
  ...rest
}: BaseTextProps) {
  return (
    <Text
      style={[
        getFontStyle("400"),
        { fontSize: fontSizes[size], color: textColors[color] },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export function MediumText({
  size = "md",
  color = "black",
  style,
  children,
  ...rest
}: BaseTextProps) {
  return (
    <Text
      style={[
        getFontStyle("500"),
        { fontSize: fontSizes[size], color: textColors[color] },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export function BoldText({
  size = "md",
  color = "black",
  style,
  children,
  ...rest
}: BaseTextProps) {
  return (
    <Text
      style={[
        getFontStyle("700"),
        { fontSize: fontSizes[size], color: textColors[color] },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
