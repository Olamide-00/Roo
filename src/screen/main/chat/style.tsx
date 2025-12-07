import { Platform, StyleSheet } from "react-native";
import { COLORS } from "../../../constant/color";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
    paddingBottom: 20,
  },
  header: {
    backgroundColor: COLORS.brand,
    paddingTop: hp("2%"), // Reduced from 5%
    paddingBottom: hp("1.5%"), // Reduced from 3%
    height: hp("10%"), // Fixed height to prevent taking too much space
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp("4%"),
    height: "100%", // Take full height of header
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1, // Take available space
  },
  backButton: {
    padding: wp("2%"),
    marginRight: wp("2%"),
  },
  profileImage: {
    width: wp("10%"), // Slightly smaller
    height: wp("10%"), // Slightly smaller
    borderRadius: wp("5%"),
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  nameContainer: {
    marginLeft: wp("2%"),
    flex: 1, // Take available space
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: wp("4%"), // Slightly smaller
    fontWeight: "600",
  },
  statusText: {
    color: COLORS.white,
    fontSize: wp("3%"), // Slightly smaller
    opacity: 0.8,
  },
  callButtonsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  callButton: {
    padding: wp("2%"),
    marginLeft: wp("2%"),
    borderRadius: wp("6%"),
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  // NEW: Chat container that takes remaining space
  chatContainer: {
    flex: 1, // This takes all remaining space after header
    backgroundColor: "#fff", // Ensure background color
  },
  keyboardOffset: {
    paddingBottom: Platform.OS === "ios" ? hp("5%") : hp("2%"),
  },

  // Connection status banner
  connectionBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    padding: 8,
  },
  connectionText: {
    color: COLORS.white,
    marginLeft: 8,
    fontSize: 14,
  },
  debugInfo: {
    position: 'absolute' as const,
    top: 70,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  debugText: {
    fontSize: 10,
    color: '#FFF',
    textAlign: 'center' as const,
  },
  disabledButton: {
    opacity: 0.5,
  },
  videoLoadingIndicator: {
    marginRight: 10,
  },
});
