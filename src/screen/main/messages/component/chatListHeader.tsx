import React from "react";
import {
  View,
  TouchableOpacity,
  TextInput,
  Text,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText } from "../../../../component/common/text";
import { COLORS } from "../../../../constant/color";

interface ChatListHeaderProps {
  totalUnreadCount: number;
  isConnected: boolean;
  onSearchPress: () => void;
  onNewChatPress: () => void;
  isSearchVisible: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchCancel: () => void;
}

export const ChatListHeader: React.FC<ChatListHeaderProps> = ({
  totalUnreadCount,
  isConnected,
  onSearchPress,
  onNewChatPress,
  isSearchVisible,
  searchQuery,
  onSearchChange,
  onSearchCancel,
}) => {
  if (isSearchVisible) {
    return (
      <View style={styles.searchHeader}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={COLORS.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search chats..."
            placeholderTextColor={COLORS.gray}
            value={searchQuery}
            onChangeText={onSearchChange}
            autoFocus
          />
          <TouchableOpacity
            onPress={onSearchCancel}
            style={styles.cancelButton}
          >
            <Ionicons name="close" size={20} color={COLORS.gray} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <BoldText style={styles.headerTitle}>Chats</BoldText>
        {totalUnreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadBadgeText}>
              {totalUnreadCount > 99 ? "99+" : totalUnreadCount}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.headerRight}>
        <View style={styles.connectionStatus}>
          <View
            style={[
              styles.connectionDot,
              { backgroundColor: isConnected ? "#4CAF50" : "#F44336" },
            ]}
          />
          <Text style={styles.connectionText}>
            {isConnected ? "Online" : "Offline"}
          </Text>
        </View>

        <TouchableOpacity style={styles.headerButton} onPress={onSearchPress}>
          <Ionicons name="search" size={24} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.headerButton} onPress={onNewChatPress}>
          <Ionicons name="add" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = {
  header: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    paddingHorizontal: 16,
    paddingVertical: 40,
    backgroundColor: COLORS.brand,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLeft: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  headerTitle: {
    fontSize: 24,
    color: COLORS.white,
    marginRight: 8,
  },
  unreadBadge: {
    backgroundColor: "#FF6B6B",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 24,
    alignItems: "center" as const,
  },
  unreadBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold" as const,
  },
  headerRight: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  connectionStatus: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginRight: 12,
  },
  connectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  connectionText: {
    color: COLORS.white,
    fontSize: 12,
    marginRight: 8,
  },
  headerButton: {
    padding: 8,
    marginLeft: 4,
  },
  searchHeader: {
    paddingHorizontal: 16,
    paddingVertical: 40,
    backgroundColor: COLORS.brand,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchInputContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  cancelButton: {
    padding: 4,
  },
};
