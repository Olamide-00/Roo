// import React, { useEffect, useState, useRef } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   Animated,
//   Alert,
//   Dimensions,
//   StatusBar,
// } from "react-native";
// import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// import { COLORS } from "../../../constant/color";
// import { Audio } from 'expo-av';
// import { getCallById } from "../../../services/callServices";

import { Text, View } from "react-native";

// const { width, height } = Dimensions.get('window');

// type RingingScreenRouteParams = {
//   callData: any;
//   isVideoCall: boolean;
//   recipientName: string;
//   recipientAvatar: string;
//   recipientId: string;
//   currentUserId: string;
//   isIncoming?: boolean;
// };

// const RingingScreen: React.FC = () => {
//   const navigation = useNavigation();
//   const route = useRoute<RouteProp<Record<string, RingingScreenRouteParams>, string>>();
//   const {
//     callData,
//     isVideoCall,
//     recipientName,
//     recipientAvatar,
//     recipientId,
//     currentUserId,
//     isIncoming = false
//   } = route.params;

//   const [call, setCall] = useState<any>(null);
//   const [callState, setCallState] = useState<'ringing' | 'connecting' | 'connected' | 'declined' | 'ended'>('ringing');
//   const [pulseAnim] = useState(new Animated.Value(1));
//   const [fadeAnim] = useState(new Animated.Value(0));
//   const [callDuration, setCallDuration] = useState(0);
//   const [isMuted, setIsMuted] = useState(false);
//   const [isSpeakerOn, setIsSpeakerOn] = useState(true);

//   const soundRef = useRef<Audio.Sound | null>(null);
//   const hasJoinedRef = useRef(false);

//   // Initialize call object
//   useEffect(() => {
//     console.log("🔄 RingingScreen mounted with params:", {
//       hasCallData: !!callData,
//       callId: callData?.id,
//       isVideoCall,
//       isIncoming,
//       recipientName
//     });

//     if (callData && typeof callData.on === 'function') {
//       console.log("✅ Using provided call object");
//       setCall(callData);
//       return;
//     }

//     if (callData?.id) {
//       console.log("🔍 Looking up call by ID:", callData.id);
//       const foundCall = getCallById(callData.id);
//       if (foundCall) {
//         console.log("✅ Found call by ID");
//         setCall(foundCall);
//       } else {
//         console.error("❌ Call not found by ID:", callData.id);
//         Alert.alert("Error", "Call not found");
//         navigation.goBack();
//       }
//     } else {
//       console.error("❌ No valid call data provided");
//       Alert.alert("Error", "Invalid call data");
//       navigation.goBack();
//     }
//   }, [callData]);

//   // Initialize fade in animation
//   useEffect(() => {
//     Animated.timing(fadeAnim, {
//       toValue: 1,
//       duration: 800,
//       useNativeDriver: true,
//     }).start();
//   }, []);

//   // Pulse animation for avatar
//   useEffect(() => {
//     const startPulseAnimation = () => {
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(pulseAnim, {
//             toValue: 1.15,
//             duration: 1200,
//             useNativeDriver: true,
//           }),
//           Animated.timing(pulseAnim, {
//             toValue: 1,
//             duration: 1200,
//             useNativeDriver: true,
//           }),
//         ])
//       ).start();
//     };

//     if (callState === 'ringing') {
//       startPulseAnimation();
//     }

//     return () => {
//       pulseAnim.stopAnimation();
//     };
//   }, [callState, pulseAnim]);

//   // Ringtone functionality
//   useEffect(() => {
//     const playRingtone = async () => {
//       try {
//         await Audio.setAudioModeAsync({
//           allowsRecordingIOS: false,
//           staysActiveInBackground: true,
//           playsInSilentModeIOS: true,
//           shouldDuckAndroid: true,
//           playThroughEarpieceAndroid: false,
//         });

//         const { sound } = await Audio.Sound.createAsync(
//           require('../../../../assets/tone/tone.mp3'),
//           { shouldPlay: true, isLooping: true, volume: 0.8 },
//           null,
//           false
//         );

//         soundRef.current = sound;
//         console.log("Ringtone started");
//       } catch (error) {
//         console.log("Could not play ringtone:", error);
//       }
//     };

//     const stopRingtone = async () => {
//       if (soundRef.current) {
//         try {
//           await soundRef.current.stopAsync();
//           await soundRef.current.unloadAsync();
//           soundRef.current = null;
//           console.log("Ringtone stopped");
//         } catch (error) {
//           console.log("Error stopping ringtone:", error);
//         }
//       }
//     };

//     if (callState === 'ringing') {
//       playRingtone();
//     } else {
//       stopRingtone();
//     }

//     return () => {
//       stopRingtone();
//     };
//   }, [callState]);

//   // FIXED: Auto-join for outgoing calls
//   useEffect(() => {
//     if (!call || isIncoming || hasJoinedRef.current) return;

//     // For OUTGOING calls, join immediately after ringing
//     const joinOutgoingCall = async () => {
//       try {
//         console.log("📞 Auto-joining outgoing call as caller");
//         hasJoinedRef.current = true;

//         await call.join({
//           audio: true,
//           video: isVideoCall,
//         });

//         console.log("✅ Caller joined successfully, waiting for recipient");
//         setCallState('connecting');
//       } catch (error) {
//         console.error("❌ Failed to auto-join outgoing call:", error);
//         Alert.alert("Call Error", "Failed to join the call");
//         navigation.goBack();
//       }
//     };

//     // Small delay to ensure call is properly initialized
//     const timer = setTimeout(joinOutgoingCall, 500);

//     return () => clearTimeout(timer);
//   }, [call, isIncoming, isVideoCall]);

//   // Subscribe to call state changes
//   useEffect(() => {
//     if (!call) {
//       console.log("⏳ Waiting for call object...");
//       return;
//     }

//     console.log("🎧 Setting up call event listeners for call:", call.id);

//     // FIXED: Only transition when OTHER participant joins
//     const unsubscribeParticipantJoined = call.on('call.session_participant_joined', (event: any) => {
//       console.log("👤 Participant joined:", event);

//       // Check if it's the OTHER participant (not ourselves)
//       if (event.participant.user_id !== currentUserId) {
//         console.log("✅ Other participant joined, transitioning to CallScreen");
//         setCallState('connected');

//         setTimeout(() => {
//           navigation.replace("CallScreen", {
//             call: call,
//             isVideoCall,
//             recipientName,
//             recipientAvatar,
//             isAlreadyJoined: true // Pass flag to prevent double join
//           });
//         }, 1000);
//       }
//     });

//     const unsubscribeEnded = call.on('call.ended', (event: any) => {
//       console.log("📵 Call ended:", event);
//       setCallState('ended');
//       setTimeout(() => {
//         navigation.goBack();
//       }, 1500);
//     });

//     const unsubscribeRejected = call.on('call.rejected', (event: any) => {
//       console.log("❌ Call rejected:", event);
//       setCallState('declined');
//       setTimeout(() => {
//         navigation.goBack();
//       }, 1500);
//     });

//     // Start call timer
//     const interval = setInterval(() => {
//       setCallDuration(prev => prev + 1);
//     }, 1000);

//     // Auto-timeout after 45 seconds
//     const timeout = setTimeout(() => {
//       if (callState === 'ringing' || callState === 'connecting') {
//         console.log("⏰ Call timeout after 45 seconds");
//         handleEndCall();
//       }
//     }, 45000);

//     return () => {
//       clearInterval(interval);
//       clearTimeout(timeout);
//       unsubscribeParticipantJoined?.();
//       unsubscribeEnded?.();
//       unsubscribeRejected?.();
//     };
//   }, [call, currentUserId, navigation, isVideoCall, recipientName, recipientAvatar, callState]);

//   const handleAcceptCall = async () => {
//     try {
//       if (!call) {
//         throw new Error("No call available");
//       }

//       setCallState('connecting');
//       console.log("✅ Accepting incoming call...");

//       await call.join({
//         audio: true,
//         video: isVideoCall,
//       });

//       console.log("✅ Call accepted successfully");
//       setCallState('connected');

//       setTimeout(() => {
//         navigation.replace("CallScreen", {
//           call: call,
//           isVideoCall,
//           recipientName,
//           recipientAvatar,
//           isAlreadyJoined: true
//         });
//       }, 1000);

//     } catch (error: any) {
//       console.error("❌ Failed to accept call:", error);
//       setCallState('ended');
//       Alert.alert("Call Failed", error.message || "Unable to accept call");
//       setTimeout(() => {
//         navigation.goBack();
//       }, 1500);
//     }
//   };

//   const handleEndCall = async () => {
//     try {
//       setCallState('ended');
//       console.log("📵 Ending call...");

//       if (call) {
//         await call.endCall();
//         console.log("✅ Call ended successfully");
//       }

//       setTimeout(() => {
//         navigation.goBack();
//       }, 1500);
//     } catch (error: any) {
//       console.error("❌ Failed to end call:", error);
//       Alert.alert("Error", error.message || "Failed to end call");
//       navigation.goBack();
//     }
//   };

//   const handleRejectCall = async () => {
//     try {
//       setCallState('declined');
//       console.log("❌ Rejecting call...");

//       if (call) {
//         if (isIncoming) {
//           await call.reject();
//         } else {
//           await call.endCall();
//         }
//       }

//       setTimeout(() => {
//         navigation.goBack();
//       }, 1500);
//     } catch (error: any) {
//       console.error("❌ Failed to reject call:", error);
//       navigation.goBack();
//     }
//   };

//   const handleToggleMute = () => {
//     setIsMuted(!isMuted);
//   };

//   const handleToggleSpeaker = () => {
//     setIsSpeakerOn(!isSpeakerOn);
//   };

//   const getStatusText = () => {
//     switch (callState) {
//       case 'ringing':
//         return isIncoming
//           ? (isVideoCall ? 'Incoming Video Call' : 'Incoming Voice Call')
//           : (isVideoCall ? 'Video Calling...' : 'Calling...');
//       case 'connecting':
//         return isIncoming ? 'Connecting...' : 'Waiting for answer...';
//       case 'connected':
//         return 'Connected';
//       case 'declined':
//         return 'Call declined';
//       case 'ended':
//         return isIncoming ? 'Missed call' : 'Call ended';
//       default:
//         return 'Calling...';
//     }
//   };

//   const formatDuration = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//   };

//   if (!call) {
//     return (
//       <View style={styles.container}>
//         <View style={styles.content}>
//           <Text style={styles.statusText}>Initializing call...</Text>
//           <TouchableOpacity
//             style={styles.backButton}
//             onPress={() => navigation.goBack()}
//           >
//             <Text style={styles.backButtonText}>Go Back</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

//       <View style={styles.backgroundOverlay} />

//       <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
//         <View style={styles.profileSection}>
//           <Animated.View
//             style={[
//               styles.avatarContainer,
//               { transform: [{ scale: pulseAnim }] }
//             ]}
//           >
//             <Image
//               source={
//                 recipientAvatar
//                   ? { uri: recipientAvatar }
//                   : require("../../../../assets/image/photo.png")
//               }
//               style={styles.avatar}
//             />

//             <View style={[styles.callTypeIndicator, { backgroundColor: isVideoCall ? '#FF6B6B' : '#4ECDC4' }]}>
//               <Ionicons
//                 name={isVideoCall ? "videocam" : "call"}
//                 size={16}
//                 color="white"
//               />
//             </View>

//             {(callState === 'ringing' || callState === 'connecting') && (
//               <Animated.View
//                 style={[
//                   styles.ripple,
//                   {
//                     transform: [{ scale: pulseAnim }],
//                     opacity: fadeAnim.interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [0, 0.3]
//                     })
//                   }
//                 ]}
//               />
//             )}
//           </Animated.View>

//           <Text style={styles.recipientName}>{recipientName}</Text>
//           <Text style={styles.statusText}>{getStatusText()}</Text>

//           {(callState === 'ringing' || callState === 'connecting') && (
//             <Text style={styles.durationText}>
//               {formatDuration(callDuration)}
//             </Text>
//           )}
//         </View>

//         <View style={styles.controlsSection}>
//           {(callState === 'ringing' || callState === 'connecting') && (
//             <>
//               {isIncoming ? (
//                 <View style={styles.incomingControls}>
//                   <View style={styles.topControls}>
//                     <TouchableOpacity
//                       style={[styles.smallControlButton, isMuted && styles.activeControl]}
//                       onPress={handleToggleMute}
//                     >
//                       <MaterialIcons
//                         name={isMuted ? "mic-off" : "mic"}
//                         size={20}
//                         color="white"
//                       />
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                       style={[styles.smallControlButton, isSpeakerOn && styles.activeControl]}
//                       onPress={handleToggleSpeaker}
//                     >
//                       <MaterialIcons
//                         name={isSpeakerOn ? "volume-up" : "volume-down"}
//                         size={20}
//                         color="white"
//                       />
//                     </TouchableOpacity>
//                   </View>

//                   <View style={styles.mainControls}>
//                     <TouchableOpacity
//                       style={[styles.mainButton, styles.declineButton]}
//                       onPress={handleRejectCall}
//                     >
//                       <Ionicons name="call" size={28} color="white" style={{ transform: [{ rotate: '135deg' }] }} />
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                       style={[styles.mainButton, styles.acceptButton]}
//                       onPress={handleAcceptCall}
//                     >
//                       <Ionicons name="call" size={28} color="white" />
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//               ) : (
//                 <View style={styles.outgoingControls}>
//                   <View style={styles.topControls}>
//                     <TouchableOpacity
//                       style={[styles.smallControlButton, isMuted && styles.activeControl]}
//                       onPress={handleToggleMute}
//                     >
//                       <MaterialIcons
//                         name={isMuted ? "mic-off" : "mic"}
//                         size={20}
//                         color="white"
//                       />
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                       style={[styles.smallControlButton, isSpeakerOn && styles.activeControl]}
//                       onPress={handleToggleSpeaker}
//                     >
//                       <MaterialIcons
//                         name={isSpeakerOn ? "volume-up" : "volume-down"}
//                         size={20}
//                         color="white"
//                       />
//                     </TouchableOpacity>
//                   </View>

//                   <View style={styles.mainControls}>
//                     <TouchableOpacity
//                       style={[styles.mainButton, styles.endCallButton]}
//                       onPress={handleEndCall}
//                     >
//                       <Ionicons name="call" size={28} color="white" style={{ transform: [{ rotate: '135deg' }] }} />
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//               )}
//             </>
//           )}

//           {(callState === 'declined' || callState === 'ended' || callState === 'connected') && (
//             <TouchableOpacity
//               style={styles.backButton}
//               onPress={() => navigation.goBack()}
//             >
//               <Text style={styles.backButtonText}>
//                 {callState === 'connected' ? 'Connecting...' : 'Go Back'}
//               </Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },
//   backgroundOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0, 0, 0, 0.9)',
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'space-between',
//     paddingTop: (StatusBar.currentHeight || 0) + 40,
//     paddingBottom: 60,
//     paddingHorizontal: 30,
//   },
//   profileSection: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   avatarContainer: {
//     position: 'relative',
//     marginBottom: 30,
//   },
//   avatar: {
//     width: 180,
//     height: 180,
//     borderRadius: 90,
//     borderWidth: 4,
//     borderColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   callTypeIndicator: {
//     position: 'absolute',
//     bottom: 15,
//     right: 15,
//     borderRadius: 18,
//     padding: 8,
//     borderWidth: 3,
//     borderColor: 'white',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   ripple: {
//     position: 'absolute',
//     width: 220,
//     height: 220,
//     borderRadius: 110,
//     borderWidth: 2,
//     borderColor: 'rgba(255, 255, 255, 0.4)',
//     top: -20,
//     left: -20,
//   },
//   recipientName: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 8,
//     textAlign: 'center',
//     textShadowColor: 'rgba(0, 0, 0, 0.5)',
//     textShadowOffset: { width: 0, height: 1 },
//     textShadowRadius: 3,
//   },
//   statusText: {
//     fontSize: 18,
//     color: 'rgba(255, 255, 255, 0.9)',
//     marginBottom: 10,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   durationText: {
//     fontSize: 16,
//     color: 'rgba(255, 255, 255, 0.7)',
//     textAlign: 'center',
//   },
//   controlsSection: {
//     alignItems: 'center',
//   },
//   incomingControls: {
//     alignItems: 'center',
//   },
//   outgoingControls: {
//     alignItems: 'center',
//   },
//   topControls: {
//     flexDirection: 'row',
//     gap: 30,
//     marginBottom: 40,
//   },
//   mainControls: {
//     flexDirection: 'row',
//     gap: 60,
//     alignItems: 'center',
//   },
//   smallControlButton: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   activeControl: {
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   mainButton: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     elevation: 8,
//   },
//   acceptButton: {
//     backgroundColor: '#4ECDC4',
//   },
//   declineButton: {
//     backgroundColor: '#FF6B6B',
//   },
//   endCallButton: {
//     backgroundColor: '#FF6B6B',
//   },
//   backButton: {
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     paddingHorizontal: 30,
//     paddingVertical: 15,
//     borderRadius: 25,
//     borderWidth: 1,
//     borderColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   backButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//     textAlign: 'center',
//   },
// });

// export default RingingScreen;

export default function RingingScreen() {
  return (
    <View>
      <Text>Chat Screen Placeholder</Text>
    </View>
  );
}
