import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RootMainNavigation from "../main";
import AuthNavigation from "../auth/stack/stack";
import { useIsAuthenticated } from "../../store/useData.store";
import { navigationRef } from '../navigationRef'; 

const Stack = createNativeStackNavigator();

export default function RootNavigation() {
  const isAuthenticated = useIsAuthenticated();

  return (
    <NavigationContainer ref={navigationRef}>
      {isAuthenticated ? <RootMainNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
}