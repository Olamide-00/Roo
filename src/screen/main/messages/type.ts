// Chat List Data Interface
export interface ChatListData {
  id: string;
  threadId: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isOnline: boolean;
  otherUserId: string;
  lastMessageSender?: string;
  isTyping?: boolean;
}

// Chat List Hook Props
export interface UseChatListProps {
  userId: string;
  streamToken: string;
}

// Chat List Hook Return Type
export interface UseChatListReturn {
  chats: ChatListData[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  isConnected: boolean;
  totalUnreadCount: number;
  refreshChats: () => Promise<void>;
  searchChats: (query: string) => ChatListData[];
  markAsRead: (channelId: string) => Promise<void>;
}

// Connection States
export type ConnectionState = "idle" | "connecting" | "connected" | "error";

// Banner Types
export type BannerType = "offline" | "connecting" | "reconnecting" | null;
