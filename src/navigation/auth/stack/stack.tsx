import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Onboarding from "../../../screen/auth/onboarding";
import GetStarted from "../../../screen/auth/getStarted";
import Login from "../../../screen/auth/login";
import SignUp from "../../../screen/auth/signUp";
import { useIsOnboarded } from "../../../store/useData.store"; 

// Define route names and their params
export type RootStackParamList = {
  Home: undefined;
  Onboarding: undefined;
  GetStarted: undefined;
  Login: undefined;
  SignUp: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AuthNavigation() {
  const isOnboarded = useIsOnboarded(); 

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={isOnboarded ? "GetStarted" : "Onboarding"} 
    >
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="GetStarted" component={GetStarted} />
    </Stack.Navigator>
  );
}
