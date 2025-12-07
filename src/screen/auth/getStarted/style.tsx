import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../../constant/color";

export const styles = StyleSheet.create({
  root: {
    marginTop: hp("50%"),
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp("2%"),
  },
  btn: {
    width: wp("44%"),
    height: hp("25%"),
    backgroundColor: COLORS.pureWhite,
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  btnContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginTop: hp("5%"),
  },
});
