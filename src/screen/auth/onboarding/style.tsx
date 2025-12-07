import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../../constant/color";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000",
  },
  photo: {
    width: wp("100%"),
    height: hp("100%"),
    resizeMode: "cover",
  },
  container: {
    position: "absolute",
    bottom: 0,
    width: wp("100%"),
    paddingTop: hp("6%"),
    paddingBottom: hp("4%"),
    paddingHorizontal: wp("6%"),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: "rgba(0,0,0,0.5)",
    overflow: "hidden",
  },
  contentContainer: {
    gap: hp("2%"),
    marginBottom: hp("3%"),
  },
  btn: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp("2%"),
  },
  footer: {
    marginTop: hp("3%"),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dots: {
    flexDirection: "row",
    gap: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  activeDot: {
    width: 24,
    height: 8,
    backgroundColor: COLORS.brand,
  },

  nextButton: {
    backgroundColor: COLORS.brand,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  getStartedButton: {
    backgroundColor: COLORS.brand,
    paddingVertical: hp("1.5%"),
    paddingHorizontal: wp("8%"),
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
