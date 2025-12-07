import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../../component/common/text";
import { COLORS } from "../../../../constant/color";

interface EmptyStateProps {
  isSearching: boolean;
  searchQuery: string;
  onNewChat: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  isSearching,
  searchQuery,
  onNewChat,
}) => {
  if (isSearching) {
    return (
      <View style={styles.container}>
        <Ionicons name="search" size={64} color={COLORS.lightGray} />
        <BoldText style={styles.title}>No chats found</BoldText>
        <RegularText style={styles.message}>
          No chats match "{searchQuery}"
        </RegularText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Ionicons name="chatbubbles-outline" size={64} color={COLORS.lightGray} />
      <BoldText style={styles.title}>No chats yet</BoldText>
      <RegularText style={styles.message}>
        Start a conversation with your friends and family
      </RegularText>

      <TouchableOpacity style={styles.startButton} onPress={onNewChat}>
        <Ionicons name="add" size={20} color="white" />
        <BoldText style={styles.startButtonText}>Start a new chat</BoldText>
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  title: {
    fontSize: 20,
    color: COLORS.gray,
    marginTop: 16,
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: "center" as const,
    lineHeight: 22,
    marginBottom: 24,
  },
  startButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: COLORS.brand,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  startButtonText: {
    color: "white",
    marginLeft: 8,
    fontSize: 16,
  },
};
