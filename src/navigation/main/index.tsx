import { createStackNavigator } from "@react-navigation/stack";
import TabNavigation from "./tab/tab";
import StackNavigation from "./stack/stack";

const Stack = createStackNavigator();

export default function RootMainNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigation} />
      <Stack.Screen name="StackNavigation" component={StackNavigation} />
    </Stack.Navigator>
  );
}
