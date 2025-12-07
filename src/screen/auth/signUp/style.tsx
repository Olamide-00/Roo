import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: hp("5%"),
  },
  header: {
    marginBottom: hp("5%"),
  },
  title: {
    flexDirection: "row",
    gap: 10,
    alignItems: "baseline",
    marginBottom: hp("2%"),
  },
  subtitle: {
    color: "#666",
    marginLeft: 2,
  },
  inputs: {
    marginTop: hp("2%"),
    gap: hp("1%"),
  },
  footer: {
    marginTop: hp("7.8%"),
    alignItems: "center",
  },
  button: {
    width: "100%",
    borderRadius: 12,
    paddingVertical: hp("2%"),
  },
  loginContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: hp("3%"),
  },
});
