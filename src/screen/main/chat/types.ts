// Stream Chat types - using custom interfaces to avoid conflicts
export interface StreamMessage {
  id: string;
  text: string;
  user?: StreamUser;
  created_at: string;
  updated_at?: string;
  attachments?: any[];
  mentioned_users?: StreamUser[];
  parent_id?: string;
  reply_count?: number;
  reactions?: any[];
  type?: string;
  status?: string;
  user_id?: string;
}

export interface StreamUser {
  id: string;
  name?: string;
  image?: string;
  online?: boolean;
  last_active?: string;
}

export interface StreamChannelData {
  id: string;
  type: string;
  name?: string;
  image?: string;
  members?: string[];
  last_message_at?: string;
  [key: string]: any;
}

// Component prop types
export interface ChatHeaderProps {
  channel: StreamChannelData;
  otherUser: StreamUser;
  isOnline: boolean;
  onBackPress: () => void;
  onCallPress: (type: "audio" | "video") => void;
}

export interface MessageListProps {
  messages: StreamMessage[];
  currentUserId: string;
  isLoading: boolean;
  onEndReached: () => void;
  onMessagePress: (message: StreamMessage) => void;
  onMessageLongPress: (message: StreamMessage) => void;
}

export interface MessageItemProps {
  message: StreamMessage;
  isCurrentUser: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

export interface OfflineBannerProps {
  isConnected: boolean;
  onRetry: () => void;
}

// Cache types
export interface MessageCache {
  messages: StreamMessage[];
  lastSyncTime: number;
  channelId: string;
}

export interface CacheManager {
  getMessages: (channelId: string) => Promise<StreamMessage[] | null>;
  setMessages: (channelId: string, messages: StreamMessage[]) => Promise<void>;
  clearCache: (channelId?: string) => Promise<void>;
  getCacheSize: () => Promise<number>;
}

// Hook types
export interface UseChatReturn {
  channel: StreamChannelData | null;
  messages: StreamMessage[];
  isLoading: boolean;
  isConnected: boolean;
  error: string | null;
  sendMessage: (text: string) => Promise<void>;
  loadMoreMessages: () => Promise<void>;
  markAsRead: () => Promise<void>;
  retryConnection: () => Promise<void>;
}

export interface UseOfflineCacheReturn {
  cachedMessages: StreamMessage[];
  isCacheAvailable: boolean;
  saveToCache: (messages: StreamMessage[]) => Promise<void>;
  loadFromCache: () => Promise<StreamMessage[]>;
  clearCache: () => Promise<void>;
}

// Error types
export interface ChatError {
  type: "network" | "permission" | "validation" | "unknown";
  message: string;
  recoverable: boolean;
}

// Event types
export interface ChatEvents {
  onMessageReceived: (message: StreamMessage) => void;
  onMessageUpdated: (message: StreamMessage) => void;
  onMessageDeleted: (messageId: string) => void;
  onUserPresenceChanged: (user: StreamUser) => void;
  onConnectionChanged: (connected: boolean) => void;
}
