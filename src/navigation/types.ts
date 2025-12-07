import { NavigatorScreenParams } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

// Auth Stack Param List
export type AuthStackParamList = {
  Onboarding: undefined;
  GetStarted: undefined;
  Login: undefined;
  SignUp: undefined;
};

// Main Stack Param List
export type MainStackParamList = {
  GetStarted: undefined;
  Chat: { threadId: string; name: string; avatar?: string };
  Details: { item: any };
};

// Tab Param List
export type TabParamList = {
  Home: undefined;
  Discover: undefined;
  Messages: undefined;
  Profile: undefined;
  MeetUp: undefined;
};

// Root Stack Param List - combines everything
export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  StackNavigation: NavigatorScreenParams<MainStackParamList>;
  Auth: NavigatorScreenParams<AuthStackParamList>;
};

// Navigation prop types
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = BottomTabScreenProps<
  TabParamList,
  T
>;

export type MainStackScreenProps<T extends keyof MainStackParamList> =
  NativeStackScreenProps<MainStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

// Composite navigation types for nested navigators
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
