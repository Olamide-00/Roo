import React from "react";
import { View, TouchableOpacity, Image, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../../component/common/text";
import { COLORS } from "../../../../constant/color";
import type { ChatListData } from "../type";

interface ChatListItemProps {
  chat: ChatListData;
  onPress: () => void;
  currentUserId: string;
}

export const ChatListItem: React.FC<ChatListItemProps> = ({
  chat,
  onPress,
  currentUserId,
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      // Today - show time
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } else if (diffInDays === 1) {
      return "Yesterday";
    } else if (diffInDays < 7) {
      // This week - show day name
      return date.toLocaleDateString([], { weekday: "short" });
    } else {
      // Older - show date
      return date.toLocaleDateString([], {
        month: "short",
        day: "numeric",
      });
    }
  };

  const truncateMessage = (message: string, maxLength: number = 50) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + "...";
  };

  const getMessagePrefix = () => {
    if (chat.lastMessageSender === currentUserId) {
      return "You: ";
    }
    return "";
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {/* Avatar Section */}
      <View style={styles.avatarContainer}>
        {/* <Image source={{ uri: chat.avatar }} style={styles.avatar} /> */}
        {chat.isOnline && <View style={styles.onlineDot} />}
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <BoldText
            style={[styles.name, chat.unreadCount > 0 && styles.unreadName]}
            numberOfLines={1}
          >
            {chat.name}
          </BoldText>

          <View style={styles.timeContainer}>
            {chat.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadBadgeText}>
                  {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
                </Text>
              </View>
            )}
            <RegularText style={styles.time}>
              {formatTime(chat.lastMessageTime)}
            </RegularText>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.messageContainer}>
            {chat.isTyping ? (
              <View style={styles.typingContainer}>
                <RegularText style={styles.typingText}>typing...</RegularText>
                <View style={styles.typingIndicator}>
                  <View style={[styles.typingDot, { animationDelay: "0ms" }]} />
                  <View
                    style={[styles.typingDot, { animationDelay: "150ms" }]}
                  />
                  <View
                    style={[styles.typingDot, { animationDelay: "300ms" }]}
                  />
                </View>
              </View>
            ) : (
              <RegularText
                style={[
                  styles.lastMessage,
                  chat.unreadCount > 0 && styles.unreadMessage,
                ]}
                numberOfLines={1}
              >
                {getMessagePrefix()}
                {truncateMessage(chat.lastMessage || "No messages yet")}
              </RegularText>
            )}
          </View>

          {/* Message status indicators */}
          {chat.lastMessageSender === currentUserId && !chat.isTyping && (
            <View style={styles.messageStatus}>
              <Ionicons
                name="checkmark-done"
                size={14}
                color={chat.unreadCount === 0 ? COLORS.primary : COLORS.gray}
              />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = {
  container: {
    flexDirection: "row" as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  avatarContainer: {
    position: "relative" as const,
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.lightGray,
  },
  onlineDot: {
    position: "absolute" as const,
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "white",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "space-between" as const,
  },
  topRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 4,
  },
  name: {
    flex: 1,
    fontSize: 16,
    color: COLORS.gray,
    marginRight: 8,
  },
  unreadName: {
    fontWeight: "bold" as const,
  },
  timeContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray,
  },
  unreadBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
    minWidth: 20,
    alignItems: "center" as const,
  },
  unreadBadgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold" as const,
  },
  bottomRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
  },
  messageContainer: {
    flex: 1,
    marginRight: 8,
  },
  lastMessage: {
    fontSize: 14,
    color: COLORS.gray,
  },
  unreadMessage: {
    color: COLORS.gray,
    fontWeight: "500" as const,
  },
  typingContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  typingText: {
    fontSize: 14,
    color: COLORS.primary,
    fontStyle: "italic" as const,
    marginRight: 4,
  },
  typingIndicator: {
    flexDirection: "row" as const,
  },
  typingDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginHorizontal: 1,
  },
  messageStatus: {
    marginLeft: 4,
  },
};
