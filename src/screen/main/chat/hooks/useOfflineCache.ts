import { useState, useCallback, useEffect } from "react";
import { CacheManager } from "../../../../utils/cache";

// Types
export interface StreamMessage {
  id: string;
  text?: string;
  user?: {
    id: string;
    name?: string;
    image?: string;
  };
  created_at: string;
  updated_at?: string;
  type?: string;
  attachments?: any[];
  // Add other properties as needed based on your Stream Chat message structure
}

// Constants
const MAX_CACHED_MESSAGES = 100; // Limit cached messages to prevent storage bloat
const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

export interface UseOfflineCacheReturn {
  cachedMessages: StreamMessage[];
  isCacheAvailable: boolean;
  isLoading: boolean;
  saveToCache: (messages: StreamMessage[]) => Promise<void>;
  loadFromCache: () => Promise<StreamMessage[]>;
  clearCache: () => Promise<void>;
  getCacheInfo: () => Promise<{
    messageCount: number;
    lastSyncTime: number | null;
    isExpired: boolean;
  }>;
}

export const useOfflineCache = (channelId: string): UseOfflineCacheReturn => {
  const [cachedMessages, setCachedMessages] = useState<StreamMessage[]>([]);
  const [isCacheAvailable, setIsCacheAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-load cache on mount
  useEffect(() => {
    if (channelId) {
      loadFromCache();
    }
  }, [channelId]);

  const saveToCache = useCallback(
    async (messages: StreamMessage[]): Promise<void> => {
      if (!channelId || !messages.length) return;

      try {
        // Sort messages by creation date (newest first) and limit count
        const sortedMessages = messages
          .sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime(),
          )
          .slice(0, MAX_CACHED_MESSAGES);

        // Use CacheManager instead of direct SecureStore access
        await CacheManager.saveToCache(channelId, sortedMessages);

        setCachedMessages(sortedMessages);
        setIsCacheAvailable(true);

        console.log(
          `💾 Cached ${sortedMessages.length} messages for channel ${channelId}`,
        );
      } catch (error) {
        console.error("Error saving to cache:", error);
        throw new Error("Failed to save messages to cache");
      }
    },
    [channelId],
  );

  const loadFromCache = useCallback(async (): Promise<StreamMessage[]> => {
    if (!channelId) return [];

    try {
      setIsLoading(true);

      // Use CacheManager to load messages
      const messages = await CacheManager.loadFromCache(channelId);

      if (messages && messages.length > 0) {
        // Check if cache is expired using CacheManager's hasCache method
        const hasCache = await CacheManager.hasCache(channelId);
        if (hasCache) {
          // Additional expiration check
          const cacheInfo = await CacheManager.getChannelCacheInfo(channelId);
          const isExpired = cacheInfo.lastSyncTime
            ? Date.now() - cacheInfo.lastSyncTime > CACHE_EXPIRY
            : false;

          if (!isExpired) {
            setCachedMessages(messages);
            setIsCacheAvailable(true);
            console.log(
              `📦 Loaded ${messages.length} cached messages for channel ${channelId}`,
            );
            return messages;
          } else {
            console.log("🗑️ Cache expired, clearing...");
            await clearCache();
          }
        }
      }

      setCachedMessages([]);
      setIsCacheAvailable(false);
      return [];
    } catch (error) {
      console.error("Error loading from cache:", error);
      setCachedMessages([]);
      setIsCacheAvailable(false);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [channelId]);

  const clearCache = useCallback(async (): Promise<void> => {
    if (!channelId) return;

    try {
      // Use CacheManager to clear cache
      await CacheManager.clearChannelCache(channelId);
      setCachedMessages([]);
      setIsCacheAvailable(false);
      console.log(`🗑️ Cache cleared for channel ${channelId}`);
    } catch (error) {
      console.error("Error clearing cache:", error);
      throw new Error("Failed to clear cache");
    }
  }, [channelId]);

  const getCacheInfo = useCallback(async () => {
    if (!channelId) {
      return {
        messageCount: 0,
        lastSyncTime: null,
        isExpired: true,
      };
    }

    try {
      // Use CacheManager to get cache info
      const cacheInfo = await CacheManager.getChannelCacheInfo(channelId);
      const isExpired = cacheInfo.lastSyncTime
        ? Date.now() - cacheInfo.lastSyncTime > CACHE_EXPIRY
        : true;

      return {
        messageCount: cacheInfo.messageCount,
        lastSyncTime: cacheInfo.lastSyncTime,
        isExpired,
      };
    } catch (error) {
      console.error("Error getting cache info:", error);
      return {
        messageCount: 0,
        lastSyncTime: null,
        isExpired: true,
      };
    }
  }, [channelId]);

  return {
    cachedMessages,
    isCacheAvailable,
    isLoading,
    saveToCache,
    loadFromCache,
    clearCache,
    getCacheInfo,
  };
};
