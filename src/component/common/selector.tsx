import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ViewStyle,
} from "react-native";
import { RegularText } from "./text";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Ionicons } from "@expo/vector-icons";

interface Option {
  id?: number | string;
  value: string;
  label?: string;
}

interface SelectorProps {
  options: Option[];
  title: string;
  value: string;
  onChange: (value: string) => void;
  style?: ViewStyle;
  placeholder?: string;
}

export default function Selector({
  options,
  title,
  value,
  onChange,
  style,
  placeholder = "Select an option",
}: SelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  // Get display text for an option
  const getDisplayText = (option: Option) => option.label || option.value;

  return (
    <View style={styles.wrapper}>
      <RegularText size="sm" style={styles.title}>
        {title}
      </RegularText>

      <View style={[styles.container, style]}>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setIsOpen(!isOpen)}
        >
          <RegularText size="sm" color={selectedOption ? "black" : "gray"}>
            {selectedOption ? getDisplayText(selectedOption) : placeholder}
          </RegularText>
          <Ionicons
            name={isOpen ? "chevron-up" : "chevron-down"}
            size={20}
            color="#555"
          />
        </TouchableOpacity>

        {isOpen && (
          <ScrollView style={styles.dropdown} nestedScrollEnabled={true}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.id || option.value}
                style={[
                  styles.option,
                  option === options[options.length - 1] && styles.lastOption,
                ]}
                onPress={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <RegularText
                  size="sm"
                  color={option.value === value ? "secondary" : "black"}
                >
                  {getDisplayText(option)}
                </RegularText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: hp("3%"),
    zIndex: 1,
  },
  container: {
    position: "relative",
  },
  title: {
    paddingBottom: hp("1.5%"),
  },
  selector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 0.5,
    borderColor: "#ccc",
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.8%"),
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    maxHeight: hp("20%"),
    backgroundColor: "#fff",
    borderWidth: 0.5,
    borderColor: "#ccc",
    borderRadius: 10,
    marginTop: 4,
    zIndex: 1000,
  },
  option: {
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.5%"),
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  lastOption: {
    borderBottomWidth: 0,
  },
});
