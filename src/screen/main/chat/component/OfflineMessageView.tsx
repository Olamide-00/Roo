import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Message {
  id?: string;
  text?: string;
  user?: {
    id?: string;
  };
  created_at?: string | Date;
}

interface OfflineMessagesViewProps {
  messages: Message[];
  currentUserId?: string;
  hasCachedMessages: boolean;
}

export const OfflineMessagesView: React.FC<OfflineMessagesViewProps> = ({
  messages,
  currentUserId,
  hasCachedMessages,
}) => {
  if (!hasCachedMessages || messages.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Ionicons name="chatbubbles-outline" size={64} color="#ccc" />
        <Text style={{ color: "#666", marginTop: 16, textAlign: "center" }}>
          No cached messages available{"\n"}Connect to internet to load chat
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View style={{ flex: 1, padding: 16 }}>
        <Text
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: 16,
            fontStyle: "italic",
          }}
        >
          Cached messages • {messages.length} messages
        </Text>
        {messages.map((message, index) => {
          const isCurrentUser = message.user?.id === currentUserId;
          const messageDate = message.created_at
            ? new Date(message.created_at)
            : new Date();

          return (
            <View
              key={message.id || index}
              style={{
                backgroundColor: isCurrentUser ? "#007AFF" : "#E5E5EA",
                padding: 12,
                borderRadius: 18,
                marginVertical: 4,
                maxWidth: "80%",
                alignSelf: isCurrentUser ? "flex-end" : "flex-start",
              }}
            >
              <Text
                style={{
                  color: isCurrentUser ? "white" : "black",
                  fontSize: 16,
                }}
              >
                {message.text || "Message"}
              </Text>
              <Text
                style={{
                  color: isCurrentUser ? "rgba(255,255,255,0.7)" : "#666",
                  fontSize: 12,
                  marginTop: 4,
                }}
              >
                {messageDate.toLocaleString([], {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
