import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
  ViewStyle,
  ActivityIndicator,
  View,
} from "react-native";
import { RegularText } from "./text";
import { COLORS } from "../../constant/color";

interface ButtonProps {
  label: string;
  func: (event: GestureResponderEvent) => void;
  width?: number | string;
  isLoading?: boolean;
  disable?: boolean;
  style?: ViewStyle;
}

export default function Button({
  label,
  func,
  width = "100%",
  isLoading = false,
  disable = false,
  style,
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={func}
      disabled={disable || isLoading}
      style={[
        styles.button,
        { width, opacity: disable || isLoading ? 0.6 : 1 },
        style,
      ]}
    >
      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator color="#fff" size="small" />
          <RegularText size="sm" color="white">
            {label}
          </RegularText>
        </View>
      ) : (
        <RegularText size="sm" color="white">
          {label}
        </RegularText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.brand,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  loading: {
    flexDirection: "row",
    gap: 10,
  },
});
