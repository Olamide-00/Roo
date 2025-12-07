import React, { ReactNode } from "react";
import { View, StyleSheet } from "react-native";
import { COLORS } from "../constant/color";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return <View style={styles.root}>{children}</View>;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: wp("4%"),
  },
});
