import { useCallback, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "../axiosInstance";
import { useDataStore } from "../../store/useData.store";

// Global state to prevent multiple simultaneous token requests
let globalTokenPromise: Promise<string | null> | null = null;
let lastTokenFetchTime = 0;
const TOKEN_FETCH_COOLDOWN = 10000; // 10 seconds cooldown

export const useStreamToken = () => {
  const { setStreamToken } = useDataStore((state) => state.actions);
  const user = useDataStore((state) => state.userData);
  const currentStreamToken = useDataStore((state) => state.streamToken);

  const isRefreshingRef = useRef(false);

  // Simple token validation (you can enhance this)
  const isTokenValid = useCallback((token: string | null): boolean => {
    if (!token || token.trim() === "") return false;

    // Basic token structure check (Stream tokens usually have specific format)
    // You can add more sophisticated validation here
    try {
      const parts = token.split(".");
      return parts.length >= 2; // JWT-like structure
    } catch {
      return false;
    }
  }, []);

  // Mutation to fetch Stream token
  const refreshTokenMutation = useMutation({
    mutationFn: async () => {
      console.log("Calling /stream/token endpoint...");

      const response = await api.post("/stream/token", {
        userId: user?.id,
        userName: user?.userName,
      });

      return response.data;
    },
    onSuccess: (data) => {
      if (data?.streamToken) {
        console.log("Stream token fetched successfully");
        setStreamToken(data.streamToken);
        lastTokenFetchTime = Date.now();
      }
    },
    onError: (error: any) => {
      console.error("Token refresh failed:", error);
    },
    onSettled: () => {
      isRefreshingRef.current = false;
      globalTokenPromise = null;
    },
  });

  // Get valid token with smart caching
  const getValidToken = useCallback(async (): Promise<string | null> => {
    console.log("Getting valid token...");

    // Step 1: Check if current token is valid
    if (isTokenValid(currentStreamToken)) {
      console.log("Using existing valid token from store");
      return currentStreamToken;
    }

    // Step 2: If token fetch is in progress, wait for it
    if (globalTokenPromise) {
      console.log("Token fetch in progress, waiting...");
      return await globalTokenPromise;
    }

    // Step 3: Check cooldown to prevent spam requests
    const now = Date.now();
    if (
      now - lastTokenFetchTime < TOKEN_FETCH_COOLDOWN &&
      !isRefreshingRef.current
    ) {
      console.log("Token fetch on cooldown, returning null");
      return null;
    }

    // Step 4: Fetch new token
    if (!user?.id || !user?.userName) {
      console.error("Cannot fetch token: missing user data");
      return null;
    }

    globalTokenPromise = (async () => {
      try {
        isRefreshingRef.current = true;
        console.log("Fetching new Stream token...");

        const result = await refreshTokenMutation.mutateAsync();
        return result?.streamToken || null;
      } catch (error) {
        console.error("Failed to fetch Stream token:", error);
        return null;
      }
    })();

    return await globalTokenPromise;
  }, [currentStreamToken, isTokenValid, refreshTokenMutation, user]);

  // Force refresh (ignores cooldown)
  const forceRefresh = useCallback(async (): Promise<string | null> => {
    if (globalTokenPromise) {
      console.log("Force refresh blocked - already fetching");
      return await globalTokenPromise;
    }

    if (!user?.id || !user?.userName) {
      console.error("Cannot force refresh: missing user data");
      return null;
    }

    console.log("Force refreshing Stream token...");

    globalTokenPromise = (async () => {
      try {
        isRefreshingRef.current = true;
        const result = await refreshTokenMutation.mutateAsync();
        return result?.streamToken || null;
      } catch (error) {
        console.error("Force refresh failed:", error);
        return null;
      }
    })();

    return await globalTokenPromise;
  }, [refreshTokenMutation, user]);

  // Check if we need to refresh token
  const needsTokenRefresh = useCallback((): boolean => {
    return !isTokenValid(currentStreamToken);
  }, [currentStreamToken, isTokenValid]);

  return {
    currentStreamToken,
    isRefreshing: refreshTokenMutation.isPending || isRefreshingRef.current,
    isError: refreshTokenMutation.isError,
    error: refreshTokenMutation.error,
    needsTokenRefresh: needsTokenRefresh(),
    isTokenValid: isTokenValid(currentStreamToken),
    getValidToken,
    forceRefresh,
    refreshToken: refreshTokenMutation.mutate,
  };
};
