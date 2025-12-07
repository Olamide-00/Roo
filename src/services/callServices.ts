// // import { StreamVideoClient, Call, User } from '@stream-io/video-react-native-sdk';
// import { Platform, Alert, PermissionsAndroid } from "react-native";
// import { Camera } from "expo-camera";
// import { Audio } from "expo-av";

// // Use a Map to store multiple video client instances by userId
// const videoClients = new Map<string, StreamVideoClient>();
// let currentUserId: string | null = null;

// // Configuration
// const STREAM_API_KEY = "xgjgz7gad86c";

// interface CallParams {
//   callerId: string;
//   calleeId: string;
//   callerName: string;
//   calleeName: string;
//   callerAvatar?: string;
//   calleeAvatar?: string;
// }

// /**
//  * Enhanced permission handling for both Android and iOS
//  */
// export const requestMediaPermissions = async (): Promise<boolean> => {
//   try {
//     console.log("🔐 Requesting media permissions...");

//     if (Platform.OS === "android") {
//       // Android specific permissions
//       const cameraGranted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.CAMERA,
//         {
//           title: "Camera Permission",
//           message: "This app needs camera access to make video calls",
//           buttonPositive: "OK",
//           buttonNegative: "Cancel",
//         }
//       );

//       const audioGranted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//         {
//           title: "Microphone Permission",
//           message: "This app needs microphone access to make calls",
//           buttonPositive: "OK",
//           buttonNegative: "Cancel",
//         }
//       );

//       console.log("📷 Android Camera permission:", cameraGranted);
//       console.log("🎤 Android Audio permission:", audioGranted);

//       if (
//         cameraGranted !== PermissionsAndroid.RESULTS.GRANTED ||
//         audioGranted !== PermissionsAndroid.RESULTS.GRANTED
//       ) {
//         Alert.alert(
//           "Permissions Required",
//           "Camera and microphone permissions are required for video/voice calls. Please enable them in your device settings.",
//           [{ text: "OK" }]
//         );
//         return false;
//       }
//     } else {
//       // iOS - Use Expo permissions
//       const cameraPermission = await Camera.requestCameraPermissionsAsync();
//       console.log("📷 iOS Camera permission:", cameraPermission.status);

//       const audioPermission = await Audio.requestPermissionsAsync();
//       console.log("🎤 iOS Audio permission:", audioPermission.status);

//       if (
//         cameraPermission.status !== "granted" ||
//         audioPermission.status !== "granted"
//       ) {
//         Alert.alert(
//           "Permissions Required",
//           "Camera and microphone permissions are required for video/voice calls. Please enable them in your device settings.",
//           [{ text: "OK" }]
//         );
//         return false;
//       }
//     }

//     console.log("✅ All media permissions granted");
//     return true;
//   } catch (error) {
//     console.error("❌ Error requesting permissions:", error);
//     Alert.alert(
//       "Permission Error",
//       "Failed to request camera/microphone permissions. Please check your app settings.",
//       [{ text: "OK" }]
//     );
//     return false;
//   }
// };

// /**
//  * Enhanced permission checking
//  */
// export const checkMediaPermissions = async (): Promise<boolean> => {
//   try {
//     if (Platform.OS === "android") {
//       const cameraGranted = await PermissionsAndroid.check(
//         PermissionsAndroid.PERMISSIONS.CAMERA
//       );
//       const audioGranted = await PermissionsAndroid.check(
//         PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
//       );

//       console.log("📷 Android Camera permission check:", cameraGranted);
//       console.log("🎤 Android Audio permission check:", audioGranted);

//       return cameraGranted && audioGranted;
//     } else {
//       // iOS - Use Expo permissions
//       const cameraPermission = await Camera.getCameraPermissionsAsync();
//       const audioPermission = await Audio.getPermissionsAsync();

//       console.log("📷 iOS Camera permission check:", cameraPermission.status);
//       console.log("🎤 iOS Audio permission check:", audioPermission.status);

//       return (
//         cameraPermission.status === "granted" &&
//         audioPermission.status === "granted"
//       );
//     }
//   } catch (error) {
//     console.error("❌ Error checking permissions:", error);
//     return false;
//   }
// };

// /**
//  * Initialize the Stream Video client with enhanced error handling
//  */
// export const initializeVideoClient = async (
//   userId: string,
//   token: string,
//   userName?: string
// ): Promise<StreamVideoClient> => {
//   try {
//     console.log("🎥 Initializing video client for user:", userId);

//     // Request permissions first
//     const hasPermissions = await requestMediaPermissions();
//     if (!hasPermissions) {
//       throw new Error("Media permissions not granted");
//     }

//     // Set current user ID
//     currentUserId = userId;

//     // Check if we already have a client for this user
//     if (videoClients.has(userId)) {
//       console.log("🎥 Video client already exists for user:", userId);
//       return videoClients.get(userId)!;
//     }

//     // Dispose any existing client for other users
//     for (const [existingUserId, client] of videoClients.entries()) {
//       if (existingUserId !== userId) {
//         console.log("🔄 Disposing previous client for user:", existingUserId);
//         try {
//           await client.disconnectUser();
//           videoClients.delete(existingUserId);
//         } catch (error) {
//           console.error("❌ Error disposing previous client:", error);
//         }
//       }
//     }

//     // Create user object
//     const user: User = {
//       id: userId,
//       name: userName || userId,
//     };

//     // Initialize the client with optimized settings for React Native
//     const videoClient = new StreamVideoClient({
//       apiKey: STREAM_API_KEY,
//       user,
//       token,
//       options: {
//         logLevel: "debug",
//         // Let the SDK handle audio devices internally
//       },
//     });

//     // Store the client instance
//     videoClients.set(userId, videoClient);

//     console.log("✅ Video client initialized successfully for user:", userId);
//     return videoClient;
//   } catch (error) {
//     console.error("❌ Failed to initialize video client:", error);
//     throw error;
//   }
// };

// /**
//  * FIXED: Video call creation with valid settings
//  */
// export const startVideoCall = async (params: CallParams): Promise<Call> => {
//   try {
//     const {
//       callerId,
//       calleeId,
//       callerName,
//       calleeName,
//       callerAvatar,
//       calleeAvatar,
//     } = params;

//     // Check permissions before starting call
//     const hasPermissions = await checkMediaPermissions();
//     if (!hasPermissions) {
//       const granted = await requestMediaPermissions();
//       if (!granted) {
//         throw new Error("Media permissions are required to start a video call");
//       }
//     }

//     // Get the caller's video client
//     const videoClient = getVideoClientForUser(callerId);
//     if (!videoClient) {
//       throw new Error("Video client is not initialized for caller");
//     }

//     console.log("🎥 Starting video call from", callerId, "to", calleeId);

//     // Generate unique call ID
//     const callId = generateCallId();

//     // Create the call
//     const call = videoClient.call("default", callId);

//     // FIXED: Use valid settings that pass Stream API validation
//     await call.getOrCreate({
//       data: {
//         members: [
//           {
//             user_id: callerId,
//           },
//           {
//             user_id: calleeId,
//           },
//         ],
//         custom: {
//           type: "video",
//           caller_id: callerId,
//           caller_name: callerName,
//           caller_avatar: callerAvatar,
//           callee_id: calleeId,
//           callee_name: calleeName,
//           callee_avatar: calleeAvatar,
//         },
//         // FIXED: Valid settings_override that pass API validation
//         settings_override: {
//           audio: {
//             default_device: "speaker", // FIXED: This field is required
//             mic_default_on: true,
//             access_request_enabled: false,
//             noise_cancellation_enabled: true,
//             noise_cancellation_mode: "medium",
//           },
//           video: {
//             camera_default_on: true,
//             access_request_enabled: false,
//             // FIXED: target_resolution must be at least 240x240
//             target_resolution: {
//               width: 640, // Must be >= 240
//               height: 480, // Must be >= 240
//             },
//             camera_facing: "front",
//           },
//           screensharing: {
//             access_request_enabled: false,
//           },
//           ring: {
//             auto_cancel_timeout_ms: 60000,
//             incoming_call_timeout_ms: 60000,
//           },
//           broadcasting: {
//             enabled: false,
//           },
//           recording: {
//             mode: "disabled",
//           },
//           transcribing: {
//             mode: "disabled",
//           },
//         },
//       },
//     });

//     console.log("✅ Video call created:", call.id);

//     // Ring the call to notify other participants
//     console.log("🔔 Ringing the call for callee:", calleeId);
//     await call.ring();

//     console.log("✅ Video call ringing sent to:", calleeId);
//     return call;
//   } catch (error) {
//     console.error("❌ Failed to start video call:", error);
//     throw error;
//   }
// };

// /**
//  * FIXED: Voice call creation with valid settings
//  */
// export const startVoiceCall = async (params: CallParams): Promise<Call> => {
//   try {
//     const {
//       callerId,
//       calleeId,
//       callerName,
//       calleeName,
//       callerAvatar,
//       calleeAvatar,
//     } = params;

//     // Check permissions before starting call
//     const hasPermissions = await checkMediaPermissions();
//     if (!hasPermissions) {
//       const granted = await requestMediaPermissions();
//       if (!granted) {
//         throw new Error("Media permissions are required to start a voice call");
//       }
//     }

//     // Get the caller's video client
//     const videoClient = getVideoClientForUser(callerId);
//     if (!videoClient) {
//       throw new Error("Video client is not initialized for caller");
//     }

//     console.log("📞 Starting voice call from", callerId, "to", calleeId);

//     // Generate unique call ID
//     const callId = generateCallId();

//     // Create the call
//     const call = videoClient.call("default", callId);

//     // FIXED: Use valid settings that pass Stream API validation
//     await call.getOrCreate({
//       data: {
//         members: [
//           {
//             user_id: callerId,
//           },
//           {
//             user_id: calleeId,
//           },
//         ],
//         custom: {
//           type: "voice",
//           caller_id: callerId,
//           caller_name: callerName,
//           caller_avatar: callerAvatar,
//           callee_id: calleeId,
//           callee_name: calleeName,
//           callee_avatar: calleeAvatar,
//         },
//         // FIXED: Valid settings_override for voice calls
//         settings_override: {
//           audio: {
//             default_device: "speaker", // FIXED: This field is required
//             mic_default_on: true,
//             access_request_enabled: false,
//             noise_cancellation_enabled: true,
//             noise_cancellation_mode: "medium",
//           },
//           video: {
//             camera_default_on: false,
//             access_request_enabled: false,
//             // FIXED: Still required even for voice calls, must be >= 240
//             target_resolution: {
//               width: 320, // Must be >= 240
//               height: 240, // Must be >= 240
//             },
//             camera_facing: "front",
//           },
//           screensharing: {
//             access_request_enabled: false,
//           },
//           ring: {
//             auto_cancel_timeout_ms: 60000,
//             incoming_call_timeout_ms: 60000,
//           },
//           broadcasting: {
//             enabled: false,
//           },
//           recording: {
//             mode: "disabled",
//           },
//           transcribing: {
//             mode: "disabled",
//           },
//         },
//       },
//     });

//     console.log("✅ Voice call created:", call.id);

//     // Ring the call to notify other participants
//     console.log("🔔 Ringing the call for callee:", calleeId);
//     await call.ring();

//     console.log("✅ Voice call ringing sent to:", calleeId);
//     return call;
//   } catch (error) {
//     console.error("❌ Failed to start voice call:", error);
//     throw error;
//   }
// };

// /**
//  * Alternative: Simplified call creation without settings_override
//  * Use this if you want to rely on default settings
//  */
// export const startSimpleVideoCall = async (
//   params: CallParams
// ): Promise<Call> => {
//   try {
//     const {
//       callerId,
//       calleeId,
//       callerName,
//       calleeName,
//       callerAvatar,
//       calleeAvatar,
//     } = params;

//     // Check permissions before starting call
//     const hasPermissions = await checkMediaPermissions();
//     if (!hasPermissions) {
//       const granted = await requestMediaPermissions();
//       if (!granted) {
//         throw new Error("Media permissions are required to start a video call");
//       }
//     }

//     // Get the caller's video client
//     const videoClient = getVideoClientForUser(callerId);
//     if (!videoClient) {
//       throw new Error("Video client is not initialized for caller");
//     }

//     console.log("🎥 Starting simple video call from", callerId, "to", calleeId);

//     // Generate unique call ID
//     const callId = generateCallId();

//     // Create the call
//     const call = videoClient.call("default", callId);

//     // FIXED: Minimal configuration without settings_override
//     await call.getOrCreate({
//       data: {
//         members: [
//           {
//             user_id: callerId,
//           },
//           {
//             user_id: calleeId,
//           },
//         ],
//         custom: {
//           type: "video",
//           caller_id: callerId,
//           caller_name: callerName,
//           caller_avatar: callerAvatar,
//           callee_id: calleeId,
//           callee_name: calleeName,
//           callee_avatar: calleeAvatar,
//         },
//         // No settings_override - use Stream defaults
//       },
//     });

//     console.log("✅ Simple video call created:", call.id);

//     // Ring the call to notify other participants
//     console.log("🔔 Ringing the call for callee:", calleeId);
//     await call.ring();

//     console.log("✅ Simple video call ringing sent to:", calleeId);
//     return call;
//   } catch (error) {
//     console.error("❌ Failed to start simple video call:", error);
//     throw error;
//   }
// };

// /**
//  * Enhanced call joining with camera state management
//  */
// export const joinCall = async (
//   callId: string,
//   isVideoCall: boolean = false
// ): Promise<Call> => {
//   try {
//     // Check permissions before joining call
//     const hasPermissions = await checkMediaPermissions();
//     if (!hasPermissions) {
//       const granted = await requestMediaPermissions();
//       if (!granted) {
//         throw new Error("Media permissions are required to join the call");
//       }
//     }

//     const videoClient = getVideoClient();
//     if (!videoClient) {
//       throw new Error("Video client is not initialized");
//     }

//     console.log("🔄 Joining call:", callId);

//     const call = videoClient.call("default", callId);

//     // Join the call
//     await call.join({
//       audio: true,
//       video: isVideoCall,
//     });

//     console.log("✅ Successfully joined call:", callId);

//     // Wait a moment and ensure camera is properly initialized
//     if (isVideoCall) {
//       setTimeout(async () => {
//         try {
//           // Check camera state and enable if needed
//           const cameraState = call.camera.state;
//           console.log("📷 Camera state after join:", cameraState.status);

//           if (cameraState.status === "disabled") {
//             console.log("🔄 Enabling camera after join...");
//             await call.camera.enable();
//           }
//         } catch (cameraError) {
//           console.error("❌ Error enabling camera after join:", cameraError);
//         }
//       }, 1000);
//     }

//     return call;
//   } catch (error) {
//     console.error("❌ Failed to join call:", error);
//     throw error;
//   }
// };

// // Keep all your existing utility functions (they remain the same)
// export const setCurrentUser = (userId: string): void => {
//   currentUserId = userId;
//   console.log("👤 Set current user:", userId);
// };

// export const getVideoClient = (): StreamVideoClient | null => {
//   if (!currentUserId) {
//     console.log("❌ No current user ID set");
//     return null;
//   }
//   return videoClients.get(currentUserId) || null;
// };

// export const getVideoClientForUser = (
//   userId: string
// ): StreamVideoClient | null => {
//   return videoClients.get(userId) || null;
// };

// const generateCallId = (): string => {
//   return `call_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
// };

// // ... rest of your existing functions (disposeVideoClientForUser, disposeAllVideoClients, etc.)

// // ... rest of your existing functions remain the same

// /**
//  * Check if a call is active
//  */
// export const isCallActive = (call: Call): boolean => {
//   try {
//     const state = call.state.callingState;
//     return state === "joined" || state === "ringing";
//   } catch (error) {
//     console.error("❌ Error checking call state:", error);
//     return false;
//   }
// };

// /**
//  * Get call participants
//  */
// export const getCallParticipants = (call: Call) => {
//   try {
//     return call.state.participants;
//   } catch (error) {
//     console.error("❌ Error getting call participants:", error);
//     return [];
//   }
// };

// /**
//  * Toggle microphone on/off
//  */
// export const toggleMicrophone = async (
//   call: Call,
//   mute: boolean
// ): Promise<void> => {
//   try {
//     if (mute) {
//       await call.microphone.disable();
//     } else {
//       await call.microphone.enable();
//     }
//     console.log(`Microphone ${mute ? "muted" : "unmuted"}`);
//   } catch (error) {
//     console.error("❌ Failed to toggle microphone:", error);
//     throw error;
//   }
// };

// /**
//  * Toggle camera on/off
//  */
// // export const toggleCamera = async (call: Call, enable: boolean): Promise<void> => {
// //   try {
// //     if (enable) {
// //       await call.camera.enable();
// //     } else {
// //       await call.camera.disable();
// //     }
// //     console.log(`Camera ${enable ? 'enabled' : 'disabled'}`);
// //   } catch (error) {
// //     console.error("❌ Failed to toggle camera:", error);
// //     throw error;
// //   }
// // };

// /**
//  * Toggle speaker on/off
//  */
// export const toggleSpeaker = async (
//   call: Call,
//   enable: boolean
// ): Promise<void> => {
//   try {
//     if (enable) {
//       await call.speaker.enable();
//     } else {
//       await call.speaker.disable();
//     }
//     console.log(`Speaker ${enable ? "enabled" : "disabled"}`);
//   } catch (error) {
//     console.error("❌ Failed to toggle speaker:", error);
//     throw error;
//   }
// };
