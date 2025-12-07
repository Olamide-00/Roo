import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, StyleSheet, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import Home from "../../../screen/main/home";
import { COLORS } from "../../../constant/color";
import Profile from "../../../screen/main/profile";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MeetUp from "../../../screen/main/meetUp";
import ChatListScreen from "../../../screen/main/messages/inde";

export type RootTabParamList = {
  Home: undefined;
  Discover: undefined;
  ChatListScreen: undefined;
  Profile: undefined;
  MeetUp: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Feather.glyphMap;

          switch (route.name) {
            case "Home":
              iconName = "home";
              break;
            case "MeetUp":
              iconName = "compass";
              break;
            case "ChatListScreen":
              iconName = "message-circle";
              break;
            case "Profile":
              iconName = "user";
              break;
            default:
              iconName = "home";
          }

          return (
            <View
              style={[
                styles.tabItemContainer,
                focused && styles.activeTabContainer,
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  focused
                    ? styles.activeIconContainer
                    : styles.inactiveIconContainer,
                ]}
              >
                <Feather
                  name={iconName}
                  size={focused ? size + 4 : size}
                  color={focused ? COLORS.white : COLORS.tabBar.inactive}
                  style={focused && styles.activeIcon}
                />
              </View>
            </View>
          );
        },
        tabBarActiveTintColor: COLORS.white,
        tabBarInactiveTintColor: COLORS.tabBar.inactive,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarShowLabel: false,
      })}
      initialRouteName="Home"
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="MeetUp" component={MeetUp} />
      <Tab.Screen name="ChatListScreen" component={ChatListScreen} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    backgroundColor: COLORS.tabBar.background,
    borderTopWidth: 0,
    borderRadius: 20,
    height: 80,
    width: "92%",
    marginHorizontal: "4%",
    bottom: hp("2%"),
    paddingHorizontal: 8,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  tabItemContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    height: 80,
  },
  activeTabContainer: {
    top: -40,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  activeIconContainer: {
    backgroundColor: COLORS.tabBar.active,
    shadowColor: COLORS.tabBar.active,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  inactiveIconContainer: {
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  activeIcon: {
    transform: [{ scale: 1.1 }],
  },
  tabBarLabel: {
    display: "none",
  },
});
