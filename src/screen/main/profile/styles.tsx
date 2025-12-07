import { StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../../constant/color";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingBottom: 60,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    backgroundColor: "#F8FAFC",
  },
  headerContainer: {
    backgroundColor: COLORS.brand,
    paddingTop: hp("4%"),
    paddingBottom: hp("10%"),
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: wp("5%"),
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  premiumBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFD700",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  premiumText: {
    marginLeft: 4,
    color: "#000",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    marginTop: -hp("8%"),
    marginHorizontal: wp("5%"),
    borderRadius: 20,
    padding: wp("5%"),
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  profileImageContainer: {
    alignItems: "center",
    marginTop: -hp("10%"),
  },
  profileImage: {
    width: wp("30%"),
    height: wp("30%"),
    borderRadius: wp("15%"),
    borderWidth: 4,
    borderColor: "#FFFFFF",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  nameContainer: {
    alignItems: "center",
    marginTop: hp("2%"),
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp("1%"),
    backgroundColor: "rgba(255, 45, 85, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  locationText: {
    color: COLORS.brand,
    marginLeft: 4,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand,
    paddingVertical: hp("1.5%"),
    borderRadius: 12,
    marginTop: hp("2%"),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  contentCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: wp("5%"),
    marginTop: hp("2%"),
    borderRadius: 20,
    padding: wp("5%"),
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  sectionTitle: {
    marginBottom: hp("2%"),
  },
  bio: {
    lineHeight: 22,
    color: "#444",
  },
  infoGrid: {
    flexDirection: "row",
    gap: wp("4%"),
  },
  infoItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "rgba(255, 45, 85, 0.1)",
    padding: 12,
    borderRadius: 12,
  },
  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  interestTag: {
    backgroundColor: "rgba(255, 45, 85, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 45, 85, 0.2)",
  },
  photoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  addPhotoButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "rgba(255, 45, 85, 0.1)",
  },
  addPhotoText: {
    color: COLORS.brand,
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: wp("2%"),
  },
  emptyPhotosContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 45, 85, 0.05)",
    borderRadius: 12,
    padding: wp("8%"),
    marginTop: hp("2%"),
  },
  photoContainer: {
    position: "relative",
    width: wp("38%"),
    height: wp("40%"),
  },
  galleryPhoto: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  mainPhotoTag: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: COLORS.brand,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  upgradeBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5F7",
    marginHorizontal: wp("5%"),
    marginVertical: hp("2%"),
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 45, 85, 0.2)",
    ...Platform.select({
      ios: {
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  upgradeArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 45, 85, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  upgradeTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  upgradeSubtext: {
    color: "#666",
    marginTop: 4,
  },
  bottomPadding: {
    height: hp("4%"),
  },

  // edit component
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalSection: {
    marginBottom: 16,
  },
  inputLabel: {
    marginBottom: 8,
    color: "#333",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  bioInput: {
    height: 100,
    textAlignVertical: "top",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.brand,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  interestOption: {
    padding: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.brand,
    marginBottom: 8,
    alignItems: "center",
    width: "30%",
  },
  selectedInterestOption: {
    backgroundColor: COLORS.brand,
  },
  selectedInterestTag: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  logoutIcon: {
    position: 'absolute',
    top: 70,
    right: 0
  },
  meetUp: {
    position: 'absolute',
    top: 70,
    left: 0,
    borderRadius: 200
  }
});
