import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "../../../constant/color";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  heroSection: {
    height: 300,
    position: "relative",
  },

  coverImage: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },

  profileOverlay: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "flex-end",
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: "#fff",
    marginRight: 15,
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    fontSize: 24,
    color: "#000",
    fontWeight: "bold",
  },

  username: {
    fontSize: 16,
    color: COLORS.brand,
  },

  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  location: {
    fontSize: 14,
    color: COLORS.brand,
    marginLeft: 5,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 20,
    color: "#000",
    fontWeight: "bold",
    marginBottom: 10,
  },

  bioText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
  },

  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 15,
  },

  interestTag: {
    backgroundColor: "rgba(0,0,0,0.1)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  interestText: {
    fontSize: 14,
    color: "#000",
  },

  photosGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 15,
    marginHorizontal: -5,
    marginBottom: 20,
  },

  photo: {
    width: (SCREEN_WIDTH - 50) / 2,
    height: 150,
    margin: 5,
    borderRadius: 15,
  },

  actionBar: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    height: 70,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 35,
  },

  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.1)",
  },
});
