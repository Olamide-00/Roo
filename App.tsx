import React from "react";
import { COLORS } from "./src/constant/color";
import RootNavigation from "./src/navigation/root/rootNavigation";
import { StatusBar, View, Platform } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GlobalVideoManager } from "./src/utils/GlobalVideoClientManager";
import { SafeAreaView } from "react-native-safe-area-context";

const queryClient = new QueryClient();

export default function App() {
  //   "stream-chat": "^9.17.0",
  // "stream-chat-expo": "^8.3.3",
  // "react-native-incall-manager": "^4.2.1",
  //             "@stream-io/react-native-webrtc": "^125.4.2",
  // "@stream-io/video-react-native-sdk": "^1.20.10",
  // "@config-plugins/react-native-webrtc": "^12.0.0",
  // "@op-engineering/op-sqlite": "^14.1.4",
  //             "@react-native-community/netinfo": "11.4.1",

  return (
    <QueryClientProvider client={queryClient}>
      <View style={{ flex: 1 }}>
        <StatusBar
          barStyle={"dark-content"}
          backgroundColor={COLORS.brand}
          translucent={false}
        />

        {Platform.OS === "android" && (
          <View
            style={{
              height: StatusBar.currentHeight,
              backgroundColor: COLORS.brand,
            }}
          />
        )}

        {Platform.OS === "ios" ? (
          <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.brand }}>
            <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
              <RootNavigation />
              <GlobalVideoManager />
            </View>
          </SafeAreaView>
        ) : (
          <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
            <RootNavigation />
            <GlobalVideoManager />
          </View>
        )}
      </View>
    </QueryClientProvider>
  );
}
