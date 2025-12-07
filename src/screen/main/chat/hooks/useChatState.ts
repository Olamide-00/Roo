import { useState, useEffect } from "react";

type ConnectionState = "idle" | "connecting" | "connected" | "error";
type BannerType = "offline" | "connecting" | "reconnecting" | null;

interface UseChatStateProps {
  connectionState: ConnectionState;
  hasCachedMessages: boolean;
}

export const useChatState = ({
  connectionState,
  hasCachedMessages,
}: UseChatStateProps) => {
  const [showOfflineBanner, setShowOfflineBanner] = useState<boolean>(false);

  // Update offline banner based on connection state
  useEffect(() => {
    setShowOfflineBanner(connectionState === "error" && hasCachedMessages);
  }, [connectionState, hasCachedMessages]);

  // Get the appropriate banner type
  const getBannerType = (): BannerType => {
    if (connectionState === "error" && hasCachedMessages) return "offline";
    if (connectionState === "connecting" && hasCachedMessages)
      return "connecting";
    if (connectionState !== "connected" && hasCachedMessages)
      return "reconnecting";
    return null;
  };

  const bannerType = getBannerType();

  // Determine current screen state
  const getScreenState = () => {
    if (connectionState === "error" && hasCachedMessages) {
      return "error_with_cache";
    }
    if (connectionState === "error") {
      return "error_no_cache";
    }
    if (connectionState === "connecting" && hasCachedMessages) {
      return "connecting_with_cache";
    }
    if (connectionState !== "connected") {
      return hasCachedMessages ? "reconnecting_with_cache" : "loading";
    }
    return "connected";
  };

  return {
    showOfflineBanner,
    bannerType,
    screenState: getScreenState(),
  };
};
