// import React, { useEffect, useRef, useCallback, useState } from "react";
// import { View, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { SafeAreaView } from "react-native-safe-area-context";

import { Text, View } from "react-native";

// import { styles } from "./style";
// import { COLORS } from "../../../constant/color";
// import { useDataStore } from "../../../store/useData.store";
// import { useOfflineCache } from "./hooks/useOfflineCache";
// import { useKeyboardAnimation } from "./hooks/useKeyboardAnimation";
// import { useVideoClient } from "./hooks/useVideoClient";
// import { useChatState } from "./hooks/useChatState";
// import { useChat } from "./hooks/useChat";
// import { useStreamToken } from "../../../api/hook/useStreamToken";

// import { MessageBanner } from "./component/messageBanner";
// import { OfflineMessagesView } from "./component/OfflineMessageView";
// import { ChatHeader } from "./component/chatHeader";
// import { LoadingView } from "./component/loadingView";
// import { ErrorView } from "./component/errorView";
// import { ChatContainer } from "./component/chatContainer";

// import { startVideoCall, startVoiceCall } from "../../../services/callServices";
// import { navigateToStack } from "../../../navigation/navigationRef";

// interface ChatProps {
//   route: {
//     params: {
//       threadId: string;
//       name: string;
//       avatar: string;
//       userId2: string;
//     };
//   };
// }

// const ChatScreen = ({ route }: ChatProps) => {
//   const { threadId, name, avatar, userId2 } = route.params;
//   const navigation = useNavigation();

//   const user = useDataStore((state) => state.userData);
//   const userId = user?.id;
//   const userName = user?.userName;

//   // Token management with proper hook usage
//   const {
//     getValidToken,
//     isRefreshing: isTokenRefreshing,
//     forceRefresh,
//     isTokenValid,
//     currentStreamToken,
//   } = useStreamToken();

//   // Custom hooks
//   const keyboardOffset = useKeyboardAnimation();
//   const isMountedRef = useRef(true);
//   const tokenFetchedRef = useRef(false);

//   // Get token on mount and when needed
//   useEffect(() => {
//     const fetchTokenIfNeeded = async () => {
//       if (!isTokenValid(currentStreamToken) && !tokenFetchedRef.current) {
//         tokenFetchedRef.current = true;
//         try {
//           await getValidToken();
//         } catch (error) {
//           console.error("Failed to fetch token:", error);
//         }
//       }
//     };

//     fetchTokenIfNeeded();
//   }, [getValidToken, isTokenValid, currentStreamToken]);

//   // Video client with token management
//   const {
//     isVideoReady,
//     isInitializingVideo,
//     initializeVideoClient,
//     ensureVideoReady,
//   } = useVideoClient({
//     userId,
//     getValidToken,
//   });

//   // Simplified chat hook
//   const {
//     channel,
//     messages,
//     isConnected,
//     connectionState,
//     error: chatError,
//     onlineStatus,
//     hasCachedMessages,
//     isUsingCache,
//     initializeChat,
//     retryConnection,
//     client: chatClient,
//   } = useChat({
//     threadId,
//     userId: userId || "",
//     userId2,
//     userName: userName || "",
//     userAvatar: user?.avatar,
//     chatName: name,
//   });

//   const { bannerType, screenState } = useChatState({
//     connectionState,
//     hasCachedMessages,
//   });

//   const {
//     isCacheAvailable,
//     isLoading: isCacheLoading,
//     clearCache,
//     getCacheInfo,
//   } = useOfflineCache(threadId);

//   // Call handlers with proper error handling
//   const handleVideoCall = useCallback(async () => {
//     try {
//       console.log("🎥 Starting video call...");

//       // Ensure video client is ready
//       if (!isVideoReady) {
//         console.log("Video client not ready, initializing...");
//         const success = await ensureVideoReady();
//         if (!success) {
//           throw new Error("Failed to initialize video client");
//         }
//       }

//       // Start the video call WITHOUT passing videoClient
//       const call = await startVideoCall({
//         callerId: userId!,
//         calleeId: userId2,
//         callerName: userName || "Unknown",
//         calleeName: name,
//         callerAvatar: user?.avatar,
//         calleeAvatar: avatar,
//       });

//       console.log("✅ Video call created successfully:", call.id);

//       // Navigate to ringing screen using nested navigation
//       navigateToStack('RingingScreen', {
//         callData: call,
//         isVideoCall: true,
//         recipientName: name,
//         recipientAvatar: avatar,
//         recipientId: userId2,
//         currentUserId: userId,
//         isIncoming: false
//       });

//     } catch (error: any) {
//       console.error("❌ Video call failed:", error);

//       // Check if it's a token error
//       if (
//         error?.message?.includes("token") ||
//         error?.code === "token_invalid" ||
//         error?.status_code === 401
//       ) {
//         console.log("Token might be invalid, refreshing...");
//         try {
//           await forceRefresh();
//           // Don't retry automatically, let user try again
//           Alert.alert(
//             "Token Expired",
//             "Please try starting the call again.",
//             [{ text: "OK" }]
//           );
//         } catch (retryError) {
//           console.error("Token refresh failed:", retryError);
//           Alert.alert("Call Failed", "Unable to start video call. Please try again later.");
//         }
//       } else {
//         Alert.alert("Call Failed", error.message || "Unable to start video call");
//       }
//     }
//   }, [userId, userId2, userName, name, user?.avatar, avatar, isVideoReady, ensureVideoReady, forceRefresh]);

//   const handleVoiceCall = useCallback(async () => {
//     try {
//       console.log("📞 Starting voice call...");

//       // Ensure video client is ready (needed for voice calls too)
//       if (!isVideoReady) {
//         console.log("Video client not ready, initializing...");
//         const success = await ensureVideoReady();
//         if (!success) {
//           throw new Error("Failed to initialize video client");
//         }
//       }

//       // Start the voice call WITHOUT passing videoClient
//       const call = await startVoiceCall({
//         callerId: userId!,
//         calleeId: userId2,
//         callerName: userName || "Unknown",
//         calleeName: name,
//         callerAvatar: user?.avatar,
//         calleeAvatar: avatar,
//       });

//       console.log("✅ Voice call created successfully:", call.id);

//       // Navigate to ringing screen using nested navigation
//       navigateToStack('RingingScreen', {
//         callData: call,
//         isVideoCall: false,
//         recipientName: name,
//         recipientAvatar: avatar,
//         recipientId: userId2,
//         currentUserId: userId,
//         isIncoming: false
//       });

//     } catch (error: any) {
//       console.error("❌ Voice call failed:", error);

//       // Check if it's a token error
//       if (
//         error?.message?.includes("token") ||
//         error?.code === "token_invalid" ||
//         error?.status_code === 401
//       ) {
//         console.log("Token might be invalid, refreshing...");
//         try {
//           await forceRefresh();
//           // Don't retry automatically, let user try again
//           Alert.alert(
//             "Token Expired",
//             "Please try starting the call again.",
//             [{ text: "OK" }]
//           );
//         } catch (retryError) {
//           console.error("Token refresh failed:", retryError);
//           Alert.alert("Call Failed", "Unable to start voice call. Please try again later.");
//         }
//       } else {
//         Alert.alert("Call Failed", error.message || "Unable to start voice call");
//       }
//     }
//   }, [userId, userId2, userName, name, user?.avatar, avatar, isVideoReady, ensureVideoReady, forceRefresh]);

//   // Initialize video client when chat is ready and token is available
//   useEffect(() => {
//     const initVideoIfReady = async () => {
//       console.log("Checking video initialization conditions:", {
//         isConnected,
//         hasChannel: !!channel,
//         isInitializingVideo,
//         isVideoReady,
//         hasToken: !!currentStreamToken,
//         tokenValid: isTokenValid(currentStreamToken),
//         userId: !!userId
//       });

//       // More lenient conditions - initialize as soon as we have basic requirements
//       if (
//         userId &&
//         isConnected &&
//         !isInitializingVideo &&
//         !isVideoReady &&
//         isTokenValid(currentStreamToken)
//       ) {
//         console.log("Initializing video client...");
//         const success = await initializeVideoClient();
//         console.log("Video initialization result:", success);

//         if (success) {
//           console.log("Video client ready for calls");
//         } else {
//           console.warn("Video client initialization failed, will retry on call attempt");
//         }
//       }
//     };

//     // Add a small delay to ensure all states are settled
//     const timeoutId = setTimeout(initVideoIfReady, 1000);

//     return () => clearTimeout(timeoutId);
//   }, [
//     userId,
//     isConnected,
//     isInitializingVideo,
//     isVideoReady,
//     initializeVideoClient,
//     isTokenValid,
//     currentStreamToken,
//   ]);

//   // Debug: Log video state changes
//   useEffect(() => {
//     console.log("Video state updated:", {
//       isVideoReady,
//       isInitializingVideo,
//       connectionState,
//       isConnected
//     });
//   }, [isVideoReady, isInitializingVideo, connectionState, isConnected]);

//   // Cleanup
//   useEffect(() => {
//     return () => {
//       isMountedRef.current = false;
//       console.log("Cleaning up chat screen...");
//     };
//   }, []);

//   // Show loading while token is being fetched
//   if (isTokenRefreshing && !isConnected) {
//     return (
//       <SafeAreaView style={styles.root}>
//         <ChatHeader
//           name={name}
//           avatar={avatar}
//           onlineStatus="Getting ready..."
//           connectionState="connecting"
//           isVideoReady={false}
//           isInitializingVideo={false}
//           onBack={() => navigation.goBack()}
//           onStartVideoCall={handleVideoCall}
//           onStartVoiceCall={handleVoiceCall}
//         />
//         <View style={{ flex: 1 }}>
//           <LoadingView />
//         </View>
//       </SafeAreaView>
//     );
//   }

//   // Common header props
//   const headerProps = {
//     name,
//     avatar,
//     onlineStatus,
//     connectionState,
//     isVideoReady,
//     isInitializingVideo,
//     onBack: () => navigation.goBack(),
//     onStartVideoCall: handleVideoCall,
//     onStartVoiceCall: handleVoiceCall,
//   };

//   // Render different states based on screen state
//   switch (screenState) {
//     case "error_with_cache":
//       return (
//         <SafeAreaView style={styles.root}>
//           <ChatHeader {...headerProps} />
//           {bannerType && (
//             <MessageBanner type={bannerType} onRetry={retryConnection} />
//           )}
//           <OfflineMessagesView
//             messages={messages}
//             currentUserId={userId}
//             hasCachedMessages={hasCachedMessages}
//           />
//         </SafeAreaView>
//       );

//     case "error_no_cache":
//       return (
//         <SafeAreaView style={styles.root}>
//           <ChatHeader {...headerProps} />
//           <View style={{ flex: 1 }}>
//             <ErrorView
//               error={chatError || "Connection failed"}
//               onRetry={retryConnection}
//               onGoBack={() => navigation.goBack()}
//               primaryColor={COLORS.primary}
//             />
//           </View>
//         </SafeAreaView>
//       );

//     case "connecting_with_cache":
//     case "reconnecting_with_cache":
//       return (
//         <SafeAreaView style={styles.root}>
//           <ChatHeader {...headerProps} />
//           {bannerType && (
//             <MessageBanner type={bannerType} onRetry={retryConnection} />
//           )}
//           <OfflineMessagesView
//             messages={messages}
//             currentUserId={userId}
//             hasCachedMessages={hasCachedMessages}
//           />
//         </SafeAreaView>
//       );

//     case "loading":
//       return (
//         <SafeAreaView style={styles.root}>
//           <ChatHeader {...headerProps} />
//           <View style={{ flex: 1 }}>
//             <LoadingView/>
//           </View>
//         </SafeAreaView>
//       );

//     case "connected":
//     default:
//       if (!channel) {
//         return (
//           <SafeAreaView style={styles.root}>
//             <ChatHeader {...headerProps} />
//             <View style={{ flex: 1 }}>
//               <LoadingView  />
//             </View>
//           </SafeAreaView>
//         );
//       }

//       return (
//         <SafeAreaView style={styles.root}>
//           <ChatHeader {...headerProps} />
//           {bannerType && (
//             <MessageBanner type={bannerType} onRetry={retryConnection} />
//           )}
//           <ChatContainer
//             client={chatClient}
//             channel={channel}
//             keyboardOffset={keyboardOffset}
//             chatContainerStyle={styles.chatContainer}
//           />
//         </SafeAreaView>
//       );
//   }
// };

// export default ChatScreen;

export default function ChatScreen() {
  return (
    <View>
      <Text>Chat Screen Placeholder</Text>
    </View>
  );
}
