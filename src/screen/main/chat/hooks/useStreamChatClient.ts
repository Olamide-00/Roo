import { useState, useEffect, useCallback, useRef } from "react";
import { StreamChat } from "stream-chat";
import { useStreamTokenRefresh } from "../../../../api/hook/useStreamToken";
import { useDataStore } from "../../../../store/useData.store";

export const useStreamChatClient = () => {
  const [client] = useState(() => StreamChat.getInstance("cqp23z2u2u68"));
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const user = useDataStore((state) => state.userData);
  const { getValidStreamToken, isRefreshing, forceRefreshToken } =
    useStreamTokenRefresh();

  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 3;
  const isConnectingRef = useRef(false);

  // Connect to Stream Chat
  const connectToStream = useCallback(async (): Promise<boolean> => {
    if (!user?.id || !user?.userName) {
      setError("User data not available");
      return false;
    }

    if (isConnectingRef.current) {
      console.log("Connection already in progress...");
      return false;
    }

    try {
      isConnectingRef.current = true;
      setConnectionState("connecting");
      setError(null);

      // Get valid token (will fetch new one if needed)
      const validToken = await getValidStreamToken();

      if (!validToken) {
        throw new Error("Failed to get Stream token");
      }

      // Disconnect if already connected with different user
      if (client.userID && client.userID !== user.id) {
        console.log("Disconnecting previous user...");
        await client.disconnectUser();
      }

      // Connect user
      if (!client.userID) {
        console.log("Connecting to Stream Chat...");
        await client.connectUser(
          {
            id: user.id,
            name: user.userName,
            image:
              user.avatar ||
              `https://ui-avatars.com/api/?name=${user.userName}&background=random`,
          },
          validToken,
        );
      }

      setIsConnected(true);
      setConnectionState("connected");
      reconnectAttempts.current = 0;
      console.log("Stream Chat connected successfully");

      return true;
    } catch (err: any) {
      console.error("Stream Chat connection failed:", err);

      // Handle token expiry specifically
      if (err.message?.includes("token") || err.code === 40) {
        console.log("Token expired, forcing refresh...");
        try {
          await forceRefreshToken();
          // Don't retry immediately, let the next call handle it
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError);
        }
      }

      setError(err.message || "Connection failed");
      setIsConnected(false);
      setConnectionState("error");
      return false;
    } finally {
      isConnectingRef.current = false;
    }
  }, [user, getValidStreamToken, forceRefreshToken, client]);

  // Retry with exponential backoff
  const retryConnection = useCallback(async (): Promise<boolean> => {
    if (reconnectAttempts.current >= maxReconnectAttempts) {
      console.log("Max reconnection attempts reached");
      setError("Failed to connect after multiple attempts");
      return false;
    }

    reconnectAttempts.current++;
    const delay = Math.pow(2, reconnectAttempts.current) * 1000;

    console.log(
      `Retry attempt ${reconnectAttempts.current}/${maxReconnectAttempts} in ${delay}ms`,
    );

    await new Promise((resolve) => setTimeout(resolve, delay));
    return await connectToStream();
  }, [connectToStream]);

  // Handle Stream Chat events
  useEffect(() => {
    const handleConnectionChanged = (event: any) => {
      console.log("Stream connection changed:", event);
      setIsConnected(event.online);
      setConnectionState(event.online ? "connected" : "error");
    };

    const handleConnectionRecovered = () => {
      console.log("Stream connection recovered");
      setIsConnected(true);
      setConnectionState("connected");
      setError(null);
      reconnectAttempts.current = 0;
    };

    const handleTokenExpired = async () => {
      console.log("Stream token expired, reconnecting...");
      setConnectionState("connecting");

      try {
        // Force refresh token and reconnect
        await forceRefreshToken();
        await connectToStream();
      } catch (error) {
        console.error("Failed to handle token expiry:", error);
        await retryConnection();
      }
    };

    // Subscribe to events
    client.on("connection.changed", handleConnectionChanged);
    client.on("connection.recovered", handleConnectionRecovered);
    client.on("token.expired", handleTokenExpired);

    return () => {
      client.off("connection.changed", handleConnectionChanged);
      client.off("connection.recovered", handleConnectionRecovered);
      client.off("token.expired", handleTokenExpired);
    };
  }, [client, connectToStream, retryConnection, forceRefreshToken]);

  // Auto-connect when user data is available
  useEffect(() => {
    if (
      user?.id &&
      user?.userName &&
      !isRefreshing &&
      !isConnectingRef.current
    ) {
      connectToStream();
    }
  }, [user?.id, user?.userName, isRefreshing, connectToStream]);

  return {
    client,
    isConnected,
    connectionState,
    error,
    isRefreshing,
    connectToStream,
    retryConnection,
  };
};
