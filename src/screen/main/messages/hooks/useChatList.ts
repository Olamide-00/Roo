import { useState, useEffect, useCallback, useRef } from "react";
import type { ChatListData, UseChatListReturn } from "../type";
import { streamService } from "../../../../services/streamService";

interface UseChatListProps {
  userId: string;
}

// Global request deduplication for chat list
let globalLoadChatsPromise: Promise<ChatListData[]> | null = null;
let lastLoadTime = 0;
const LOAD_COOLDOWN = 5000; // 5 seconds between loads

export const useChatList = ({
  userId,
}: UseChatListProps): UseChatListReturn => {
  const [chats, setChats] = useState<ChatListData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalUnreadCount, setTotalUnreadCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  const client = streamService.getClient();
  const isMountedRef = useRef(true);
  const hasLoadedRef = useRef(false);

  // Load chats with smart deduplication
  const loadChats = useCallback(async (): Promise<void> => {
    const now = Date.now();

    // Check cooldown
    if (now - lastLoadTime < LOAD_COOLDOWN && hasLoadedRef.current) {
      console.log("LoadChats on cooldown, skipping...");
      return;
    }

    // If already loading, wait for existing request
    if (globalLoadChatsPromise) {
      console.log("LoadChats already in progress, waiting...");
      try {
        const result = await globalLoadChatsPromise;
        if (isMountedRef.current) {
          setChats(result);
          const totalUnread = result.reduce(
            (sum, chat) => sum + chat.unreadCount,
            0,
          );
          setTotalUnreadCount(totalUnread);
          setError(null);
          hasLoadedRef.current = true;
        }
      } catch (err: any) {
        console.error("Shared loadChats failed:", err);
        if (isMountedRef.current) {
          setError(err.message || "Failed to load chats");
        }
      }
      return;
    }

    // Start new load request
    globalLoadChatsPromise = (async (): Promise<ChatListData[]> => {
      try {
        console.log("Loading chats for user:", userId);
        lastLoadTime = now;

        // Ensure connection using centralized service
        const connected = await streamService.ensureConnection(userId, "User");
        if (!connected) {
          throw new Error("Failed to establish connection");
        }

        // Query channels with conservative limits
        const filter = {
          type: "messaging",
          members: { $in: [userId] },
        };

        const sort = [{ last_message_at: -1 }] as const;
        const options = {
          limit: 25, // Conservative limit
          message_limit: 1,
        };

        const channels = await client.queryChannels(filter, sort, options);

        // Transform to ChatListData
        const transformedChats: ChatListData[] = channels.map((channel) => {
          const members = Object.values(channel.state.members);
          const otherMember = members.find(
            (member) => member.user?.id !== userId,
          );
          const lastMessage =
            channel.state.messages[channel.state.messages.length - 1];
          const unreadCount = channel.countUnread() || 0;

          return {
            id: channel.id || "",
            threadId: channel.id || "",
            name: otherMember?.user?.name || "Unknown User",
            avatar:
              otherMember?.user?.image ||
              `https://ui-avatars.com/api/?name=${otherMember?.user?.name || "U"}&background=random`,
            lastMessage: lastMessage?.text || "",
            lastMessageTime: lastMessage?.created_at
              ? new Date(lastMessage.created_at)
              : new Date(),
            unreadCount,
            isOnline: otherMember?.user?.online || false,
            otherUserId: otherMember?.user?.id || "",
            lastMessageSender: lastMessage?.user?.id,
            isTyping: false,
          };
        });

        transformedChats.sort(
          (a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime(),
        );

        return transformedChats;
      } finally {
        globalLoadChatsPromise = null;
      }
    })();

    try {
      const result = await globalLoadChatsPromise;
      if (isMountedRef.current) {
        setChats(result);
        const totalUnread = result.reduce(
          (sum, chat) => sum + chat.unreadCount,
          0,
        );
        setTotalUnreadCount(totalUnread);
        setError(null);
        hasLoadedRef.current = true;
        setIsLoading(false);
      }
    } catch (err: any) {
      console.error("Failed to load chats:", err);
      if (isMountedRef.current) {
        setError(err.message || "Failed to load chats");
        setIsLoading(false);
      }
    }
  }, [userId, client]);

  // Refresh chats
  const refreshChats = useCallback(async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    hasLoadedRef.current = false; // Allow fresh load
    lastLoadTime = 0; // Reset cooldown
    await loadChats();
    setIsRefreshing(false);
  }, [loadChats]);

  // Search chats (local filtering)
  const searchChats = useCallback(
    (query: string) => {
      return chats.filter((chat) =>
        chat.name.toLowerCase().includes(query.toLowerCase()),
      );
    },
    [chats],
  );

  // Mark as read
  const markAsRead = useCallback(
    async (channelId: string) => {
      try {
        const channel = client.channel("messaging", channelId);
        await channel.markRead();

        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat.threadId === channelId ? { ...chat, unreadCount: 0 } : chat,
          ),
        );

        setTotalUnreadCount((prev) => {
          const chat = chats.find((c) => c.threadId === channelId);
          return prev - (chat?.unreadCount || 0);
        });
      } catch (err) {
        console.error("Failed to mark as read:", err);
      }
    },
    [chats, client],
  );

  // Set up real-time listeners with connection check
  useEffect(() => {
    if (!streamService.isUserConnected(userId)) return;

    const handleNewMessage = (event: any) => {
      if (event.user?.id === userId || !isMountedRef.current) return;

      setChats((prevChats) => {
        const updatedChats = [...prevChats];
        const chatIndex = updatedChats.findIndex(
          (chat) => chat.threadId === event.channel?.id,
        );

        if (chatIndex !== -1) {
          updatedChats[chatIndex] = {
            ...updatedChats[chatIndex],
            lastMessage: event.message?.text || "",
            lastMessageTime: new Date(event.message?.created_at || Date.now()),
            lastMessageSender: event.user?.id,
            unreadCount: updatedChats[chatIndex].unreadCount + 1,
          };

          const updatedChat = updatedChats.splice(chatIndex, 1)[0];
          updatedChats.unshift(updatedChat);
        }

        return updatedChats;
      });

      setTotalUnreadCount((prev) => prev + 1);
    };

    const handleTypingStart = (event: any) => {
      if (event.user?.id === userId) return;
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.threadId === event.channel?.id
            ? { ...chat, isTyping: true }
            : chat,
        ),
      );
    };

    const handleTypingStop = (event: any) => {
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.threadId === event.channel?.id
            ? { ...chat, isTyping: false }
            : chat,
        ),
      );
    };

    client.on("message.new", handleNewMessage);
    client.on("typing.start", handleTypingStart);
    client.on("typing.stop", handleTypingStop);

    return () => {
      client.off("message.new", handleNewMessage);
      client.off("typing.start", handleTypingStart);
      client.off("typing.stop", handleTypingStop);
    };
  }, [userId, client]);

  // Monitor connection status
  useEffect(() => {
    const updateConnectionStatus = () => {
      const status = streamService.getConnectionStatus();
      setIsConnected(status.isConnected && status.clientConnected);
    };

    updateConnectionStatus();
    const interval = setInterval(updateConnectionStatus, 3000);

    return () => clearInterval(interval);
  }, []);

  // Load chats when we have a connection and token
  useEffect(() => {
    if (userId && !hasLoadedRef.current && !isRefreshing) {
      const status = streamService.getConnectionStatus();

      // Only load if we have a token or can get one
      if (status.hasToken || status.currentUserId !== userId) {
        loadChats();
      }
    }
  }, [userId, isRefreshing, loadChats]);

  // Cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return {
    chats,
    isLoading,
    isRefreshing,
    error,
    isConnected,
    totalUnreadCount,
    refreshChats,
    searchChats,
    markAsRead,
  };
};
