import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GetStarted from "../../../screen/auth/getStarted";
// import Chat from "../../../screen/main/chat/index";
import Detail from "../../../screen/main/details";
import CallScreen from "../../../screen/main/call";
import ChatScreen from "../../../screen/main/chat/index";
import RingingScreen from "../../../screen/main/ringing";

// Define route names and their params
export type RootStackParamList = {
  GetStarted: undefined;
  Chat: { threadId: string; name: string };
  Details: { item: any };
  CallScreen: { item: any };
  ChatScreen: any;
  RingingScreen: any;
  // Profile: { userId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GetStarted" component={GetStarted} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="Details" component={Detail} />
      <Stack.Screen name="RingingScreen" component={RingingScreen}  options={{
      headerShown: false,
      gestureEnabled: false,
    }}/>
      <Stack.Screen name="CallScreen" component={CallScreen} options={{
      headerShown: false,
      gestureEnabled: false,
    }} />
    </Stack.Navigator>
  );
}
