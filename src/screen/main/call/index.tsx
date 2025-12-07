// import React, { useEffect, useState } from "react";
// import { View, TouchableOpacity, StyleSheet, Alert, Text } from "react-native";
// import {
//   Call,
//   StreamCall,
//   CallContent,
//   StreamVideo,
// } from "@stream-io/video-react-native-sdk";
// import { Ionicons } from "@expo/vector-icons";
// import { COLORS } from "../../../constant/color";
// import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
// import { OverlayProvider } from "stream-chat-expo";
// import { getVideoClient, checkMediaPermissions, requestMediaPermissions } from "../../../services/callServices";

import { Text, View } from "react-native";

// type CallScreenRouteParams = {
//   call: Call;
//   isVideoCall: boolean;
//   recipientName: string;
//   recipientAvatar: string;
//   isAlreadyJoined?: boolean;
// };

// const formatDuration = (seconds: number) => {
//   const mins = Math.floor(seconds / 60);
//   const secs = seconds % 60;
//   return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
// };

// const CallScreen: React.FC = () => {
//   const navigation = useNavigation();
//   const route = useRoute<RouteProp<Record<string, CallScreenRouteParams>, string>>();
//   const { call, isVideoCall, recipientName, recipientAvatar, isAlreadyJoined = false } = route.params;

//   const [callDuration, setCallDuration] = useState(0);
//   const [isCallActive, setIsCallActive] = useState(false);
//   const [isMuted, setIsMuted] = useState(false);
//   const [isSpeakerOn, setIsSpeakerOn] = useState(false);
//   const [isVideoEnabled, setIsVideoEnabled] = useState(isVideoCall);

//   const videoClient = getVideoClient();

//   useEffect(() => {
//     if (!call) {
//       console.error("No call object provided");
//       navigation.goBack();
//       return;
//     }

//     console.log("CallScreen mounted for call:", call.id);

//     // Set up call duration timer
//     let durationInterval: NodeJS.Timeout | null = null;

//     const startDurationTimer = () => {
//       if (durationInterval) {
//         clearInterval(durationInterval);
//       }
//       durationInterval = setInterval(() => {
//         setCallDuration(prev => prev + 1);
//       }, 1000);
//     };

//     const initializeCall = async () => {
//       try {
//         const currentState = call.state.callingState;
//         console.log("Current call state:", currentState);

//         // FIXED: Only join if not already joined
//         if (!isAlreadyJoined && currentState !== 'joined') {
//           console.log("Joining call from CallScreen...");

//           // Check permissions before joining (especially important for video calls)
//           const hasPermissions = await checkMediaPermissions();
//           if (!hasPermissions) {
//             console.log("⚠️ Permissions not granted, requesting...");
//             const granted = await requestMediaPermissions();
//             if (!granted) {
//               Alert.alert(
//                 "Permissions Required",
//                 isVideoCall
//                   ? "Camera and microphone permissions are required for video calls. Please enable them in your device settings."
//                   : "Microphone permission is required for voice calls. Please enable it in your device settings.",
//                 [
//                   { text: "Cancel", onPress: () => navigation.goBack(), style: "cancel" },
//                   { text: "Settings", onPress: () => {
//                     // On Android, you might want to open settings
//                     // For now, just go back
//                     navigation.goBack();
//                   }}
//                 ]
//               );
//               return;
//             }
//           }

//           await call.join({
//             audio: true,
//             video: isVideoCall,
//           });
//           console.log("Successfully joined call");
//         } else {
//           console.log("Already joined call, skipping join");
//         }

//         setIsCallActive(true);
//         // Start timer after successful join
//         startDurationTimer();
//       } catch (error) {
//         console.error("Failed to initialize call:", error);
//         setIsCallActive(false);
//         Alert.alert("Call Error", "Failed to join the call");
//         navigation.goBack();
//       }
//     };

//     initializeCall();

//     // Listen for call events
//     const unsubscribeEnded = call.on('call.ended', (event: any) => {
//       console.log("Call ended event received:", event);
//       setIsCallActive(false);
//       if (durationInterval) {
//         clearInterval(durationInterval);
//         durationInterval = null;
//       }

//       Alert.alert("Call Ended", "The call has ended");
//       setTimeout(() => {
//         navigation.goBack();
//       }, 1000);
//     });

//     const unsubscribeLeft = call.on('call.session_participant_left', (event: any) => {
//       console.log("Participant left:", event);

//       // Check if we have any participants left (excluding ourselves)
//       const participants = call.state.participants;
//       const otherParticipants = participants.filter(
//         p => p.userId !== call.currentUserId
//       );

//       if (otherParticipants.length === 0) {
//         console.log("All other participants left, ending call");
//         Alert.alert("Call Ended", "The other participant has left");
//         setTimeout(() => {
//           handleEndCall();
//         }, 2000);
//       }
//     });

//     return () => {
//       if (durationInterval) {
//         clearInterval(durationInterval);
//       }
//       unsubscribeEnded?.();
//       unsubscribeLeft?.();

//       // FIXED: Properly leave the call when component unmounts
//       if (call && isCallActive) {
//         const leaveCall = async () => {
//           try {
//             const currentState = call.state.callingState;
//             if (currentState === 'joined') {
//               await call.leave();
//               console.log("Left call on unmount");
//             }
//           } catch (error) {
//             console.warn("Error leaving call on unmount:", error);
//           }
//         };
//         // Note: We intentionally don't await here to avoid blocking unmount
//         // The call.leave() will handle cleanup asynchronously
//         leaveCall();
//       }
//     };
//   }, [call, isVideoCall, navigation, isAlreadyJoined, isCallActive]);

//   const handleEndCall = async () => {
//     try {
//       console.log("Ending call...");
//       setIsCallActive(false);

//       if (call) {
//         await call.endCall();
//         console.log("Call ended successfully");
//       }
//     } catch (error) {
//       console.error("Failed to end call:", error);
//     } finally {
//       navigation.goBack();
//     }
//   };

//   const handleToggleMute = async () => {
//     try {
//       if (!call) return;

//       const currentAudioEnabled = call.microphone.state.status === 'enabled';

//       if (currentAudioEnabled) {
//         await call.microphone.disable();
//         setIsMuted(true);
//         console.log("Microphone muted");
//       } else {
//         await call.microphone.enable();
//         setIsMuted(false);
//         console.log("Microphone unmuted");
//       }
//     } catch (error) {
//       console.error("Failed to toggle mute:", error);
//       // Revert UI state on error
//       setIsMuted(call.microphone.state.status !== 'enabled');
//     }
//   };

//   const handleToggleSpeaker = async () => {
//     try {
//       if (!call || !call.speaker) {
//         console.warn("Speaker control not available");
//         setIsSpeakerOn(!isSpeakerOn);
//         return;
//       }

//       const currentSpeakerEnabled = call.speaker.state.status === 'enabled';

//       if (currentSpeakerEnabled) {
//         await call.speaker.disable();
//         setIsSpeakerOn(false);
//         console.log("Speaker disabled - using earpiece");
//       } else {
//         await call.speaker.enable();
//         setIsSpeakerOn(true);
//         console.log("Speaker enabled");
//       }
//     } catch (error) {
//       console.error("Failed to toggle speaker:", error);
//       setIsSpeakerOn(!isSpeakerOn);
//     }
//   };

//   const handleToggleVideo = async () => {
//     try {
//       if (!call) return;

//       const currentState = call.camera.state.status === 'enabled';

//       if (currentState) {
//         await call.camera.disable();
//         setIsVideoEnabled(false);
//         console.log("Camera disabled");
//       } else {
//         await call.camera.enable();
//         setIsVideoEnabled(true);
//         console.log("Camera enabled");
//       }
//     } catch (error) {
//       console.error("Failed to toggle video:", error);
//       // Revert UI state on error
//       setIsVideoEnabled(call.camera.state.status === 'enabled');
//     }
//   };

//   if (!videoClient) {
//     return (
//       <View style={styles.errorContainer}>
//         <Text style={styles.errorText}>Video client not available</Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => navigation.goBack()}
//         >
//           <Text style={styles.backButtonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   if (!call) {
//     return (
//       <View style={styles.errorContainer}>
//         <Text style={styles.errorText}>Call not available</Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => navigation.goBack()}
//         >
//           <Text style={styles.backButtonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <OverlayProvider>
//       <StreamVideo client={videoClient}>
//         <StreamCall call={call}>
//           <View style={styles.container}>
//             <CallContent />

//             <View style={styles.callInfoOverlay}>
//               <Text style={styles.participantName}>{recipientName}</Text>
//               <Text style={styles.callDuration}>{formatDuration(callDuration)}</Text>
//             </View>

//             <View style={styles.controlsOverlay}>
//               <View style={styles.topControls}>
//                 {isVideoCall && (
//                   <TouchableOpacity
//                     onPress={handleToggleVideo}
//                     style={[
//                       styles.controlButton,
//                       { backgroundColor: isVideoEnabled ? 'rgba(255, 255, 255, 0.2)' : '#FF6B6B' }
//                     ]}
//                   >
//                     <Ionicons
//                       name={isVideoEnabled ? "videocam" : "videocam-off"}
//                       size={24}
//                       color="white"
//                     />
//                   </TouchableOpacity>
//                 )}
//               </View>

//               <View style={styles.bottomControls}>
//                 <TouchableOpacity
//                   onPress={handleToggleMute}
//                   style={[
//                     styles.controlButton,
//                     { backgroundColor: isMuted ? '#FF6B6B' : 'rgba(255, 255, 255, 0.2)' }
//                   ]}
//                 >
//                   <Ionicons
//                     name={isMuted ? "mic-off" : "mic"}
//                     size={24}
//                     color="white"
//                   />
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={handleEndCall}
//                   style={[styles.controlButton, styles.endCallButton]}
//                 >
//                   <Ionicons
//                     name="call"
//                     size={28}
//                     color="white"
//                     style={{ transform: [{ rotate: '135deg' }] }}
//                   />
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={handleToggleSpeaker}
//                   style={[
//                     styles.controlButton,
//                     { backgroundColor: isSpeakerOn ? COLORS.brand : 'rgba(255, 255, 255, 0.2)' }
//                   ]}
//                 >
//                   <Ionicons
//                     name={isSpeakerOn ? "volume-high" : "volume-medium"}
//                     size={24}
//                     color="white"
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {__DEV__ && (
//               <View style={styles.debugContainer}>
//                 <Text style={styles.debugText}>Call ID: {call.id}</Text>
//                 <Text style={styles.debugText}>Duration: {formatDuration(callDuration)}</Text>
//                 <Text style={styles.debugText}>Type: {isVideoCall ? 'Video' : 'Voice'}</Text>
//                 <Text style={styles.debugText}>Active: {isCallActive ? 'Yes' : 'No'}</Text>
//                 <Text style={styles.debugText}>State: {call.state.callingState}</Text>
//                 <Text style={styles.debugText}>Joined: {isAlreadyJoined ? 'Pre-joined' : 'Joined here'}</Text>
//               </View>
//             )}
//           </View>
//         </StreamCall>
//       </StreamVideo>
//     </OverlayProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "black",
//   },
//   errorContainer: {
//     flex: 1,
//     backgroundColor: "black",
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   errorText: {
//     color: 'white',
//     fontSize: 18,
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   backButton: {
//     backgroundColor: COLORS.brand,
//     paddingHorizontal: 30,
//     paddingVertical: 15,
//     borderRadius: 25,
//   },
//   backButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   callInfoOverlay: {
//     position: "absolute",
//     top: 60,
//     left: 0,
//     right: 0,
//     alignItems: "center",
//     zIndex: 1,
//   },
//   participantName: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "white",
//     marginBottom: 5,
//     textShadowColor: 'rgba(0, 0, 0, 0.7)',
//     textShadowOffset: { width: 0, height: 1 },
//     textShadowRadius: 3,
//   },
//   callDuration: {
//     fontSize: 16,
//     color: "rgba(255, 255, 255, 0.8)",
//     textShadowColor: 'rgba(0, 0, 0, 0.7)',
//     textShadowOffset: { width: 0, height: 1 },
//     textShadowRadius: 3,
//   },
//   controlsOverlay: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     zIndex: 1,
//   },
//   topControls: {
//     flexDirection: "row",
//     justifyContent: "center",
//     paddingHorizontal: 40,
//     marginBottom: 20,
//   },
//   bottomControls: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     paddingHorizontal: 40,
//     paddingBottom: 60,
//   },
//   controlButton: {
//     borderRadius: 35,
//     padding: 15,
//     alignItems: "center",
//     justifyContent: "center",
//     minWidth: 60,
//     minHeight: 60,
//   },
//   endCallButton: {
//     backgroundColor: "#FF6B6B",
//     borderRadius: 40,
//     padding: 20,
//   },
//   debugContainer: {
//     position: 'absolute',
//     top: 150,
//     right: 10,
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     padding: 10,
//     borderRadius: 5,
//     zIndex: 2,
//   },
//   debugText: {
//     color: 'white',
//     fontSize: 10,
//     marginBottom: 2,
//   },
// });

// export default CallScreen;

export default function CallScreen() {
  return (
    <View>
      <Text>Call Screen Placeholder</Text>
    </View>
  );
}
