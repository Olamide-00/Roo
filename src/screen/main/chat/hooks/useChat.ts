import { useState, useEffect, useCallback, useRef } from "react";
import { streamService } from "../../../../services/streamService";

interface UseChatProps {
  threadId: string;
  userId: string;
  userId2: string;
  userName: string;
  userAvatar?: string;
  chatName: string;
}

export const useChat = ({
  threadId,
  userId,
  userId2,
  userName,
  userAvatar,
  chatName,
}: UseChatProps) => {
  const [channel, setChannel] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);
  const [onlineStatus, setOnlineStatus] = useState("Connecting...");
  const [hasCachedMessages, setHasCachedMessages] = useState(false);
  const [isUsingCache, setIsUsingCache] = useState(false);

  const client = streamService.getClient();
  const isInitializedRef = useRef(false);
  const isMountedRef = useRef(true);

  // Initialize chat
  const initializeChat = useCallback(async () => {
    if (isInitializedRef.current) {
      console.log("Chat already initialized for threadId:", threadId);
      return;
    }

    if (!userId || !userName) {
      console.error("Missing user data");
      return;
    }

    try {
      setConnectionState("connecting");
      setError(null);

      console.log("Initializing chat for threadId:", threadId);

      // Ensure connection using centralized service
      const connected = await streamService.ensureConnection(
        userId,
        userName,
        userAvatar,
      );
      if (!connected) {
        throw new Error("Failed to establish Stream connection");
      }

      if (!isMountedRef.current) return;

      // Set up channel
      console.log("Setting up channel...");
      const chatChannel = client.channel("messaging", threadId, {
        name: chatName,
        members: [userId, userId2],
        created_by_id: userId,
      });

      await chatChannel.watch();

      if (!isMountedRef.current) return;

      // Update state
      setChannel(chatChannel);
      setMessages(chatChannel.state.messages || []);
      setIsConnected(true);
      setConnectionState("connected");
      setOnlineStatus("Online");
      isInitializedRef.current = true;

      console.log("Chat initialized successfully for threadId:", threadId);

      // Mark as read
      try {
        await chatChannel.markRead();
      } catch (readError) {
        console.warn("Failed to mark as read:", readError);
      }
    } catch (err: any) {
      console.error("Chat initialization failed:", err);

      if (isMountedRef.current) {
        setError(err.message || "Failed to initialize chat");
        setConnectionState("error");
        setOnlineStatus("Offline");
      }
    }
  }, [threadId, userId, userName, userAvatar, chatName, userId2, client]);

  // Retry connection
  const retryConnection = useCallback(async () => {
    console.log("Retrying connection for threadId:", threadId);
    isInitializedRef.current = false;
    setError(null);

    try {
      // Force token refresh for retry
      await streamService.forceTokenRefresh();
    } catch (refreshError) {
      console.error("Token refresh failed during retry:", refreshError);
    }

    await initializeChat();
  }, [threadId, initializeChat]);

  // Set up message listeners
  useEffect(() => {
    if (!channel || !isConnected) return;

    const handleNewMessage = (event: any) => {
      if (!isMountedRef.current) return;

      setMessages((prev) => {
        if (prev.some((msg) => msg.id === event.message.id)) {
          return prev;
        }
        return [...prev, event.message];
      });
    };

    const handleMessageUpdated = (event: any) => {
      if (!isMountedRef.current) return;

      setMessages((prev) =>
        prev.map((msg) => (msg.id === event.message.id ? event.message : msg)),
      );
    };

    channel.on("message.new", handleNewMessage);
    channel.on("message.updated", handleMessageUpdated);

    return () => {
      channel.off("message.new", handleNewMessage);
      channel.off("message.updated", handleMessageUpdated);
    };
  }, [channel, isConnected]);

  // Handle global connection events
  useEffect(() => {
    const handleConnectionChanged = (event: any) => {
      setIsConnected(event.online);
      setConnectionState(event.online ? "connected" : "error");
      setOnlineStatus(event.online ? "Online" : "Offline");
    };

    const handleTokenExpired = async () => {
      console.log("Token expired, refreshing...");
      setConnectionState("connecting");
      setOnlineStatus("Reconnecting...");

      try {
        await streamService.forceTokenRefresh();
        isInitializedRef.current = false;
        await initializeChat();
      } catch (error) {
        console.error("Failed to handle token expiry:", error);
      }
    };

    client.on("connection.changed", handleConnectionChanged);
    client.on("token.expired", handleTokenExpired);

    return () => {
      client.off("connection.changed", handleConnectionChanged);
      client.off("token.expired", handleTokenExpired);
    };
  }, [client, initializeChat]);

  // Monitor connection status
  useEffect(() => {
    const checkConnection = () => {
      const status = streamService.getConnectionStatus();
      setIsConnected(status.isConnected && status.clientConnected);
    };

    checkConnection();
    const interval = setInterval(checkConnection, 3000);

    return () => clearInterval(interval);
  }, []);

  // Initialize when ready
  useEffect(() => {
    if (userId && userName && !isInitializedRef.current) {
      const status = streamService.getConnectionStatus();

      // Only initialize if we have token or can get one
      if (status.hasToken || status.currentUserId !== userId) {
        initializeChat();
      }
    }
  }, [userId, userName, initializeChat]);

  // Cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      console.log("Cleaning up chat for threadId:", threadId);
    };
  }, [threadId]);

  return {
    channel,
    messages,
    isConnected,
    connectionState,
    error,
    onlineStatus,
    hasCachedMessages,
    isUsingCache,
    initializeChat,
    retryConnection,
    client,
  };
};
