// utils/cacheUtils.ts
import * as SecureStore from "expo-secure-store";
import { useCallback, useEffect, useState } from "react";

const CACHE_PREFIX = "chat_messages_";

/**
 * Utility to manage global cache operations across all channels
 */
export class CacheManager {
  /**
   * Get all cached channel IDs
   * Note: expo-secure-store doesn't provide getAllKeysAsync, so we need to maintain our own key registry
   */
  private static async getCachedKeys(): Promise<string[]> {
    try {
      // Since SecureStore doesn't support getAllKeys, we need to maintain our own registry
      const keyRegistry = await SecureStore.getItemAsync("cache_key_registry");
      return keyRegistry ? JSON.parse(keyRegistry) : [];
    } catch (error) {
      console.error("Error getting cached keys:", error);
      return [];
    }
  }

  /**
   * Update the key registry with a new key
   */
  private static async addKeyToRegistry(key: string): Promise<void> {
    try {
      const currentKeys = await this.getCachedKeys();
      if (!currentKeys.includes(key)) {
        const newKeys = [...currentKeys, key];
        await SecureStore.setItemAsync(
          "cache_key_registry",
          JSON.stringify(newKeys),
        );
      }
    } catch (error) {
      console.error("Error adding key to registry:", error);
    }
  }

  /**
   * Remove a key from the registry
   */
  private static async removeKeyFromRegistry(key: string): Promise<void> {
    try {
      const currentKeys = await this.getCachedKeys();
      const newKeys = currentKeys.filter((k) => k !== key);
      await SecureStore.setItemAsync(
        "cache_key_registry",
        JSON.stringify(newKeys),
      );
    } catch (error) {
      console.error("Error removing key from registry:", error);
    }
  }

  /**
   * Get all cached channel IDs
   */
  static async getAllCachedChannels(): Promise<string[]> {
    try {
      const keys = await this.getCachedKeys();
      return keys
        .filter((key) => key.startsWith(CACHE_PREFIX))
        .map((key) => key.replace(CACHE_PREFIX, ""));
    } catch (error) {
      console.error("Error getting cached channels:", error);
      return [];
    }
  }

  /**
   * Save messages to cache and update registry
   */
  static async saveToCache(channelId: string, messages: any[]): Promise<void> {
    try {
      const cacheKey = `${CACHE_PREFIX}${channelId}`;
      const cacheData = {
        messages,
        lastSyncTime: Date.now(),
      };

      await SecureStore.setItemAsync(cacheKey, JSON.stringify(cacheData));
      await this.addKeyToRegistry(cacheKey);
    } catch (error) {
      console.error("Error saving to cache:", error);
      throw new Error("Failed to save messages to cache");
    }
  }

  /**
   * Load messages from cache
   */
  static async loadFromCache(channelId: string): Promise<any[]> {
    try {
      const cacheKey = `${CACHE_PREFIX}${channelId}`;
      const cached = await SecureStore.getItemAsync(cacheKey);

      if (!cached) {
        return [];
      }

      const data = JSON.parse(cached);
      return data.messages || [];
    } catch (error) {
      console.error("Error loading from cache:", error);
      return [];
    }
  }

  /**
   * Clear cache for a specific channel
   */
  static async clearChannelCache(channelId: string): Promise<void> {
    try {
      const cacheKey = `${CACHE_PREFIX}${channelId}`;
      await SecureStore.deleteItemAsync(cacheKey);
      await this.removeKeyFromRegistry(cacheKey);
    } catch (error) {
      console.error("Error clearing channel cache:", error);
      throw new Error("Failed to clear channel cache");
    }
  }

  /**
   * Clear all cached data (useful for logout)
   */
  static async clearAllCache(): Promise<void> {
    try {
      const channels = await this.getAllCachedChannels();
      await Promise.all(
        channels.map((channelId) => this.clearChannelCache(channelId)),
      );

      // Also clear the registry itself
      await SecureStore.deleteItemAsync("cache_key_registry");

      console.log(`🗑️ Cleared cache for ${channels.length} channels`);
    } catch (error) {
      console.error("Error clearing all cache:", error);
      throw new Error("Failed to clear all cache");
    }
  }

  /**
   * Get total cache size and message count across all channels
   */
  static async getCacheStats(): Promise<{
    totalChannels: number;
    totalMessages: number;
    oldestCache: number | null;
    newestCache: number | null;
  }> {
    try {
      const channels = await this.getAllCachedChannels();
      let totalMessages = 0;
      let oldestCache: number | null = null;
      let newestCache: number | null = null;

      for (const channelId of channels) {
        try {
          const messages = await this.loadFromCache(channelId);
          totalMessages += messages.length;

          // Get the cache time from the actual cache data
          const cacheKey = `${CACHE_PREFIX}${channelId}`;
          const cached = await SecureStore.getItemAsync(cacheKey);
          if (cached) {
            const data = JSON.parse(cached);
            const cacheTime = data.lastSyncTime;

            if (!oldestCache || cacheTime < oldestCache) {
              oldestCache = cacheTime;
            }
            if (!newestCache || cacheTime > newestCache) {
              newestCache = cacheTime;
            }
          }
        } catch (error) {
          console.warn(`Error reading cache for channel ${channelId}:`, error);
        }
      }

      return {
        totalChannels: channels.length,
        totalMessages,
        oldestCache,
        newestCache,
      };
    } catch (error) {
      console.error("Error getting cache stats:", error);
      return {
        totalChannels: 0,
        totalMessages: 0,
        oldestCache: null,
        newestCache: null,
      };
    }
  }

  /**
   * Clean up expired caches across all channels
   */
  static async cleanupExpiredCache(
    maxAge: number = 24 * 60 * 60 * 1000, // 24 hours
  ): Promise<number> {
    try {
      const channels = await this.getAllCachedChannels();
      let cleanedCount = 0;
      const currentTime = Date.now();

      for (const channelId of channels) {
        try {
          const cacheKey = `${CACHE_PREFIX}${channelId}`;
          const cached = await SecureStore.getItemAsync(cacheKey);
          if (cached) {
            const data = JSON.parse(cached);
            const isExpired = currentTime - data.lastSyncTime > maxAge;

            if (isExpired) {
              await this.clearChannelCache(channelId);
              cleanedCount++;
            }
          }
        } catch (error) {
          console.warn(`Error cleaning cache for channel ${channelId}:`, error);
        }
      }

      console.log(`🧹 Cleaned ${cleanedCount} expired caches`);
      return cleanedCount;
    } catch (error) {
      console.error("Error during cache cleanup:", error);
      return 0;
    }
  }

  /**
   * Check if cache exists for a channel
   */
  static async hasCache(channelId: string): Promise<boolean> {
    try {
      const cacheKey = `${CACHE_PREFIX}${channelId}`;
      const cached = await SecureStore.getItemAsync(cacheKey);
      return cached !== null;
    } catch (error) {
      console.error("Error checking cache:", error);
      return false;
    }
  }

  /**
   * Get cache info for a specific channel
   */
  static async getChannelCacheInfo(channelId: string): Promise<{
    messageCount: number;
    lastSyncTime: number | null;
  }> {
    try {
      const messages = await this.loadFromCache(channelId);
      const cacheKey = `${CACHE_PREFIX}${channelId}`;
      const cached = await SecureStore.getItemAsync(cacheKey);

      let lastSyncTime = null;
      if (cached) {
        const data = JSON.parse(cached);
        lastSyncTime = data.lastSyncTime;
      }

      return {
        messageCount: messages.length,
        lastSyncTime,
      };
    } catch (error) {
      console.error("Error getting channel cache info:", error);
      return {
        messageCount: 0,
        lastSyncTime: null,
      };
    }
  }
}

/**
 * Hook for managing global cache operations
 * Useful for settings screens, cache management, etc.
 */
export const useGlobalCache = () => {
  const [cacheStats, setCacheStats] = useState({
    totalChannels: 0,
    totalMessages: 0,
    oldestCache: null as number | null,
    newestCache: null as number | null,
  });
  const [isLoading, setIsLoading] = useState(false);

  const refreshStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const stats = await CacheManager.getCacheStats();
      setCacheStats(stats);
    } catch (error) {
      console.error("Failed to refresh cache stats:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearAllCache = useCallback(async () => {
    setIsLoading(true);
    try {
      await CacheManager.clearAllCache();
      await refreshStats(); // Refresh stats after clearing
    } catch (error) {
      console.error("Failed to clear all cache:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [refreshStats]);

  const cleanupExpiredCache = useCallback(async () => {
    setIsLoading(true);
    try {
      const cleanedCount = await CacheManager.cleanupExpiredCache();
      await refreshStats(); // Refresh stats after cleanup
      return cleanedCount;
    } catch (error) {
      console.error("Failed to cleanup cache:", error);
      return 0;
    } finally {
      setIsLoading(false);
    }
  }, [refreshStats]);

  useEffect(() => {
    refreshStats();
  }, [refreshStats]);

  return {
    cacheStats,
    isLoading,
    refreshStats,
    clearAllCache,
    cleanupExpiredCache,
  };
};
