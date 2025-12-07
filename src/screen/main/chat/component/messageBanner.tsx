import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface MessageBannerProps {
  type: "offline" | "connecting" | "reconnecting";
  onRetry?: () => void;
}

export const MessageBanner: React.FC<MessageBannerProps> = ({
  type,
  onRetry,
}) => {
  const getBannerConfig = () => {
    switch (type) {
      case "offline":
        return {
          backgroundColor: "#FF6B35",
          icon: "cloud-offline" as const,
          message: "You're offline. Showing cached messages.",
          showRetry: true,
        };
      case "connecting":
        return {
          backgroundColor: "#4CAF50",
          icon: "sync" as const,
          message: "Connecting... Showing cached messages",
          showRetry: false,
        };
      case "reconnecting":
        return {
          backgroundColor: "#FF9500",
          icon: "refresh" as const,
          message: "Reconnecting... Showing cached messages",
          showRetry: false,
        };
      default:
        return null;
    }
  };

  const config = getBannerConfig();
  if (!config) return null;

  return (
    <View
      style={{
        backgroundColor: config.backgroundColor,
        paddingVertical: 8,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Ionicons name={config.icon} size={16} color="white" />
        <Text style={{ color: "white", marginLeft: 8, fontSize: 14 }}>
          {config.message}
        </Text>
      </View>
      {config.showRetry && onRetry && (
        <TouchableOpacity onPress={onRetry}>
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 14 }}>
            Retry
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
