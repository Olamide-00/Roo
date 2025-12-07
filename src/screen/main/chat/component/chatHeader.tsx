import React from "react";
import { View, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { styles } from "../style";
import { COLORS } from "../../../../constant/color";
import { BoldText } from "../../../../component/common/text";

interface ChatHeaderProps {
  name: string;
  avatar: string;
  onlineStatus: string;
  connectionState: string;
  isVideoReady: boolean;
  isInitializingVideo: boolean;
  onBack: () => void;
  onStartVideoCall: () => void;
  onStartVoiceCall: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  name,
  avatar,
  onlineStatus,
  connectionState,
  isVideoReady,
  isInitializingVideo,
  onBack,
  onStartVideoCall,
  onStartVoiceCall,
}) => {
  // Determine status text based on connection state
  const getStatusText = () => {
    if (connectionState === "error") return "Offline";
    if (connectionState === "connecting") return "Connecting...";
    if (connectionState === "reconnecting") return "Reconnecting...";
    if (isInitializingVideo) return "Preparing calls...";
    return onlineStatus;
  };

  // Determine if calls should be enabled
  const shouldEnableCalls = () => {
    // Allow calls if chat is connected, even if video client isn't fully ready
    // The call handlers will initialize video client if needed
    return connectionState === "connected" && !isInitializingVideo;
  };

  const callsEnabled = shouldEnableCalls();

  return (
    <View style={styles.header}>
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.profileButton}>
            {/* <Image 
              source={
                avatar 
                  ? { uri: avatar } 
                  : require('../../../../../assets/image/photo.png')
              }
              style={styles.profileImage}
              onError={(e) => {
                console.log("Avatar load error:", e.nativeEvent.error);
              }}
            /> */}
          </TouchableOpacity>
          <View style={styles.nameContainer}>
            <BoldText style={styles.headerTitle} numberOfLines={1}>
              {name}
            </BoldText>
            <BoldText
              style={[
                styles.statusText,
                connectionState === "error" && styles.offlineStatus,
              ]}
              numberOfLines={1}
            >
              {getStatusText()}
            </BoldText>
          </View>
        </View>
        <View style={styles.callButtonsContainer}>
          {isInitializingVideo && (
            <ActivityIndicator
              size="small"
              color={COLORS.white}
              style={styles.videoLoadingIndicator}
            />
          )}

          {/* Video Call Button */}
          <TouchableOpacity
            style={[styles.callButton, !callsEnabled && styles.disabledButton]}
            onPress={onStartVideoCall}
            disabled={!callsEnabled}
            activeOpacity={callsEnabled ? 0.7 : 1}
          >
            <FontAwesome
              name="video-camera"
              size={20}
              color={callsEnabled ? COLORS.white : COLORS.gray}
            />
          </TouchableOpacity>

          {/* Voice Call Button */}
          <TouchableOpacity
            style={[styles.callButton, !callsEnabled && styles.disabledButton]}
            onPress={onStartVoiceCall}
            disabled={!callsEnabled}
            activeOpacity={callsEnabled ? 0.7 : 1}
          >
            <Ionicons
              name="call"
              size={20}
              color={callsEnabled ? COLORS.white : COLORS.gray}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Debug info for development */}
      {__DEV__ && (
        <View style={styles.debugInfo}>
          <BoldText style={styles.debugText}>
            Video: {isVideoReady ? "Ready" : "Not Ready"} | Initializing:{" "}
            {isInitializingVideo ? "Yes" : "No"} | Connection: {connectionState}
          </BoldText>
        </View>
      )}
    </View>
  );
};
