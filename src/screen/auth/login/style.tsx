import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: hp("15%"),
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
  },
  forgotPassword: {
    alignItems: "flex-end",
    marginTop: hp("2%"),
  },
  footer: {
    marginTop: hp("5%"),
    alignItems: "center",
  },
  button: {
    width: "100%",
    borderRadius: 12,
    paddingVertical: hp("2%"),
  },
  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: hp("3%"),
    width: "100%",
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  orText: {
    marginHorizontal: wp("4%"),
    color: "#666",
  },
  socialButtons: {
    flexDirection: "row",
    gap: wp("4%"),
    marginBottom: hp("4%"),
  },
  socialButton: {
    width: wp("14%"),
    height: wp("14%"),
    borderRadius: wp("7%"),
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  signupContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: hp("2%"),
  },
});
