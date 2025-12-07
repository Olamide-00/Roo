import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { RegularText } from "./text";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constant/color";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import React, { useState } from "react";

type Props = {
  placeholder: string;
  value: string;
  setValue: (val: string) => void;
  title: string;
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
};

export default function CustomInput({
  placeholder,
  value,
  setValue,
  title,
  icon,
  isPassword = false,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.wrapper}>
      <RegularText size="sm" style={styles.title}>
        {title}
      </RegularText>

      <View style={styles.inputContainer}>
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={COLORS.brand}
            style={styles.icon}
          />
        )}

        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={setValue}
          style={styles.input}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor="#999"
        />

        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#555"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: hp("3%"),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0.4,
    borderColor: "#ccc",
    paddingHorizontal: wp("3%"),
    height: hp("6.5%"),
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    paddingHorizontal: wp("2%"),
    fontSize: 14,
    color: "#000",
    width: wp("100%"),
  },
  icon: {
    marginRight: wp("2%"),
  },
  title: {
    paddingBottom: hp("1.5%"),
  },
});
