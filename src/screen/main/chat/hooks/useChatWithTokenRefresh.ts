import { useState, useEffect, useCallback, useRef } from "react";
import { StreamChat } from "stream-chat";

interface UseChatWithTokenRefreshProps {
  threadId: string;
  userId: string;
  userId2: string;
  userName: string;
  userAvatar?: string;
  chatName: string;
  client: StreamChat;
  ensureConnection: () => Promise<boolean>;
}

export const useChatWithTokenRefresh = ({
  threadId,
  userId,
  userId2,
  userName,
  userAvatar,
  chatName,
  client,
  ensureConnection,
}: UseChatWithTokenRefreshProps) => {
  const [channel, setChannel] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [onlineStatus, setOnlineStatus] = useState("Online");
  const [hasCachedMessages, setHasCachedMessages] = useState(false);
  const [isUsingCache, setIsUsingCache] = useState(false);

  const isMountedRef = useRef(true);

  // Initialize chat channel
  const initializeChat = useCallback(async () => {
    try {
      // Ensure connection (this will handle token refresh automatically)
      const hasConnection = await ensureConnection();
      if (!hasConnection) {
        throw new Error("Failed to establish connection");
      }

      if (!isMountedRef.current) return;

      console.log("Initializing chat channel...");

      // Create or get channel
      const chatChannel = client.channel("messaging", threadId, {
        name: chatName,
        members: [userId, userId2],
        created_by_id: userId,
      });

      // Watch the channel
      await chatChannel.watch();

      if (!isMountedRef.current) return;

      setChannel(chatChannel);

      // Get initial messages
      const state = chatChannel.state;
      setMessages(state.messages || []);

      setError(null);
      console.log("Chat channel initialized successfully");

      // Mark as read
      try {
        await chatChannel.markRead();
      } catch (markReadError) {
        console.warn("Failed to mark as read:", markReadError);
      }
    } catch (err: any) {
      console.error("Chat initialization failed:", err);
      if (isMountedRef.current) {
        setError(err.message || "Failed to initialize chat");
      }
    }
  }, [threadId, userId, userId2, chatName, client, ensureConnection]);

  // Retry connection
  const retryConnection = useCallback(async () => {
    console.log("Retrying chat connection...");
    setError(null);

    try {
      await initializeChat();
    } catch (err: any) {
      console.error("Retry failed:", err);
      setError(err.message || "Retry failed");
    }
  }, [initializeChat]);

  // Set up message listeners
  useEffect(() => {
    if (!channel) return;

    const handleNewMessage = (event: any) => {
      if (!isMountedRef.current) return;

      setMessages((prevMessages) => {
        const messageExists = prevMessages.some(
          (msg) => msg.id === event.message.id,
        );
        if (messageExists) return prevMessages;

        return [...prevMessages, event.message];
      });
    };

    const handleMessageUpdated = (event: any) => {
      if (!isMountedRef.current) return;

      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === event.message.id ? event.message : msg,
        ),
      );
    };

    const handleMessageDeleted = (event: any) => {
      if (!isMountedRef.current) return;

      setMessages((prevMessages) =>
        prevMessages.filter((msg) => msg.id !== event.message.id),
      );
    };

    channel.on("message.new", handleNewMessage);
    channel.on("message.updated", handleMessageUpdated);
    channel.on("message.deleted", handleMessageDeleted);

    return () => {
      channel.off("message.new", handleNewMessage);
      channel.off("message.updated", handleMessageUpdated);
      channel.off("message.deleted", handleMessageDeleted);
    };
  }, [channel]);

  // Update online status based on connection state
  useEffect(() => {
    if (client.wsConnection?.isConnecting) {
      setOnlineStatus("Connecting...");
    } else if (client.wsConnection?.isHealthy) {
      setOnlineStatus("Online");
    } else {
      setOnlineStatus("Offline");
    }
  }, [client.wsConnection]);

  // Cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return {
    channel,
    messages,
    isConnected: client.wsConnection?.isHealthy || false,
    connectionState: client.wsConnection?.isHealthy
      ? "connected"
      : client.wsConnection?.isConnecting
        ? "connecting"
        : "error",
    error,
    onlineStatus,
    hasCachedMessages,
    isUsingCache,
    initializeChat,
    retryConnection,
  };
};
