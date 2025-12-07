import { useState, useEffect, useCallback, useRef } from "react";
import { StreamChat } from "stream-chat";
import { useStreamTokenRefresh } from "../../../../api/hook/useStreamToken";
import { useDataStore } from "../../../../store/useData.store";

export const useStreamClient = () => {
  const [client] = useState(() => StreamChat.getInstance("cqp23z2u2u68"));
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const user = useDataStore((state) => state.userData);
  const { getValidToken, forceRefresh, isRefreshing } = useStreamTokenRefresh();

  const isConnectingRef = useRef(false);
  const connectionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasInitializedRef = useRef(false);

  // Clear any existing timeout
  const clearConnectionTimeout = useCallback(() => {
    if (connectionTimeoutRef.current) {
      clearTimeout(connectionTimeoutRef.current);
      connectionTimeoutRef.current = null;
    }
  }, []);

  // Connect to Stream with protection against multiple calls
  const connect = useCallback(async (): Promise<boolean> => {
    // Prevent multiple simultaneous connections
    if (isConnectingRef.current) {
      console.log("Connection already in progress, skipping...");
      return false;
    }

    // Check if already connected
    if (client.userID && isConnected) {
      console.log("Already connected to Stream Chat");
      return true;
    }

    if (!user?.id || !user?.userName) {
      console.error("Cannot connect: missing user data");
      setError("User data not available");
      return false;
    }

    try {
      isConnectingRef.current = true;
      setConnectionState("connecting");
      setError(null);
      clearConnectionTimeout();

      console.log("Connecting to Stream Chat...");

      // Get valid token
      const token = await getValidToken();
      if (!token) {
        throw new Error("Failed to get Stream token");
      }

      // Set connection timeout
      connectionTimeoutRef.current = setTimeout(() => {
        if (isConnectingRef.current) {
          console.error("Connection timeout");
          isConnectingRef.current = false;
          setConnectionState("error");
          setError("Connection timeout");
        }
      }, 15000); // 15 second timeout

      // Disconnect if connected with different user
      if (client.userID && client.userID !== user.id) {
        console.log("Disconnecting previous user...");
        await client.disconnectUser();
      }

      // Connect user
      if (!client.userID) {
        await client.connectUser(
          {
            id: user.id,
            name: user.userName,
            image:
              user.avatar ||
              `https://ui-avatars.com/api/?name=${user.userName}&background=random`,
          },
          token,
        );
      }

      clearConnectionTimeout();
      setIsConnected(true);
      setConnectionState("connected");
      hasInitializedRef.current = true;
      console.log("Stream Chat connected successfully");

      return true;
    } catch (err: any) {
      console.error("Stream connection failed:", err);

      // Handle specific error types
      if (err.message?.includes("token") || err.code === 40) {
        console.log("Token error, will retry with fresh token");
      }

      setError(err.message || "Connection failed");
      setIsConnected(false);
      setConnectionState("error");
      return false;
    } finally {
      isConnectingRef.current = false;
      clearConnectionTimeout();
    }
  }, [user, getValidToken, client, isConnected, clearConnectionTimeout]);

  // Ensure connection helper with single-call protection
  const ensureConnection = useCallback(async (): Promise<boolean> => {
    // If already connected and healthy, return immediately
    if (client.userID && client.wsConnection?.isHealthy) {
      return true;
    }

    // If currently connecting, wait for it to complete
    if (isConnectingRef.current) {
      console.log("Connection in progress, waiting...");

      // Wait for connection with timeout
      const startTime = Date.now();
      while (isConnectingRef.current && Date.now() - startTime < 10000) {
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      return client.userID !== undefined && client.wsConnection?.isHealthy;
    }

    // Try to connect
    return await connect();
  }, [client, connect]);

  // Handle Stream events (set up once)
  useEffect(() => {
    const handleConnectionChanged = (event: any) => {
      console.log(
        "Stream connection changed:",
        event.online ? "online" : "offline",
      );
      setIsConnected(event.online);
      setConnectionState(event.online ? "connected" : "error");
    };

    const handleConnectionRecovered = () => {
      console.log("Stream connection recovered");
      setIsConnected(true);
      setConnectionState("connected");
      setError(null);
    };

    const handleTokenExpired = async () => {
      console.log("Stream token expired, refreshing...");

      // Prevent multiple token refresh attempts
      if (isRefreshingRef.current || isConnectingRef.current) {
        console.log("Token refresh already in progress");
        return;
      }

      try {
        await forceRefresh();
        // Don't automatically reconnect here - let ensureConnection handle it
      } catch (error) {
        console.error("Token refresh failed:", error);
      }
    };

    // Only set up listeners once
    client.on("connection.changed", handleConnectionChanged);
    client.on("connection.recovered", handleConnectionRecovered);
    client.on("token.expired", handleTokenExpired);

    return () => {
      client.off("connection.changed", handleConnectionChanged);
      client.off("connection.recovered", handleConnectionRecovered);
      client.off("token.expired", handleTokenExpired);
    };
  }, [client, forceRefresh]); // Minimal dependencies

  // Initialize connection ONCE when user data is available
  useEffect(() => {
    // Only initialize once and when we have required data
    if (
      user?.id &&
      user?.userName &&
      !hasInitializedRef.current &&
      !isRefreshing &&
      !isConnectingRef.current
    ) {
      console.log("Initializing Stream Chat connection...");
      connect();
    }
  }, [user?.id, user?.userName, isRefreshing]); // Don't include connect in deps

  // Cleanup
  useEffect(() => {
    return () => {
      clearConnectionTimeout();
      isConnectingRef.current = false;
      hasInitializedRef.current = false;
    };
  }, [clearConnectionTimeout]);

  return {
    client,
    isConnected,
    connectionState,
    error,
    isRefreshing,
    ensureConnection,
  };
};
