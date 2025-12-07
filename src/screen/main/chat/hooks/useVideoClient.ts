import { useState, useCallback, useRef, useEffect } from 'react';
import { initializeVideoClient, getVideoClient, disposeVideoClient } from '../../../../services/callServices';

interface UseVideoClientProps {
  userId: string | undefined;
  getValidToken: () => Promise<string>;
}

interface UseVideoClientReturn {
  isVideoReady: boolean;
  isInitializingVideo: boolean;
  initializeVideoClient: () => Promise<boolean>;
  ensureVideoReady: () => Promise<boolean>;
  disposeVideo: () => Promise<void>;
}

export const useVideoClient = ({ 
  userId, 
  getValidToken 
}: UseVideoClientProps): UseVideoClientReturn => {
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isInitializingVideo, setIsInitializingVideo] = useState(false);
  const initializationRef = useRef(false);
  const retryCountRef = useRef(0);

  // Check if video client is already available
  useEffect(() => {
    const checkExistingClient = () => {
      const existingClient = getVideoClient();
      if (existingClient) {
        console.log("Video client already exists and ready");
        setIsVideoReady(true);
        setIsInitializingVideo(false);
      }
    };

    checkExistingClient();
  }, []);

  const initializeVideo = useCallback(async (): Promise<boolean> => {
    if (!userId) {
      console.log("Cannot initialize video client: userId is missing");
      return false;
    }

    // Check if already ready
    const existingClient = getVideoClient();
    if (existingClient && isVideoReady) {
      console.log("Video client already ready");
      return true;
    }

    // Prevent multiple simultaneous initialization attempts
    if (isInitializingVideo || initializationRef.current) {
      console.log("Video client initialization already in progress");
      return false;
    }

    try {
      setIsInitializingVideo(true);
      initializationRef.current = true;

      console.log("Starting video client initialization for user:", userId);

      // Get a valid token
      const token = await getValidToken();
      if (!token) {
        throw new Error("No valid token available");
      }

      console.log("Token obtained, initializing video client...");

      // Initialize the video client
      const videoClient = await initializeVideoClient(userId, token);
      
      if (videoClient) {
        console.log("Video client initialized successfully");
        setIsVideoReady(true);
        retryCountRef.current = 0;
        return true;
      } else {
        throw new Error("Video client initialization returned null");
      }

    } catch (error: any) {
      console.error("Failed to initialize video client:", error);
      
      // Retry logic for token-related errors
      if (
        (error?.message?.includes("token") || 
         error?.code === "token_invalid" ||
         error?.status_code === 401) &&
        retryCountRef.current < 2
      ) {
        console.log(`Token error, retrying... (attempt ${retryCountRef.current + 1})`);
        retryCountRef.current += 1;
        
        // Wait a bit before retrying
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        try {
          // Force token refresh and retry
          const newToken = await getValidToken();
          if (newToken) {
            const videoClient = await initializeVideoClient(userId, newToken);
            if (videoClient) {
              console.log("Video client initialized successfully on retry");
              setIsVideoReady(true);
              retryCountRef.current = 0;
              return true;
            }
          }
        } catch (retryError) {
          console.error("Retry failed:", retryError);
        }
      }

      setIsVideoReady(false);
      return false;

    } finally {
      setIsInitializingVideo(false);
      initializationRef.current = false;
    }
  }, [userId, getValidToken, isVideoReady, isInitializingVideo]);

  const ensureVideoReady = useCallback(async (): Promise<boolean> => {
    // If already ready, return true
    if (isVideoReady && getVideoClient()) {
      return true;
    }

    // If not ready, try to initialize
    console.log("Video client not ready, initializing...");
    return await initializeVideo();
  }, [isVideoReady, initializeVideo]);

  const disposeVideo = useCallback(async (): Promise<void> => {
    try {
      console.log("Disposing video client...");
      setIsInitializingVideo(false);
      setIsVideoReady(false);
      initializationRef.current = false;
      retryCountRef.current = 0;
      
      await disposeVideoClient();
      console.log("Video client disposed");
    } catch (error) {
      console.error("Error disposing video client:", error);
    }
  }, []);

  // Auto-cleanup on unmount
  useEffect(() => {
    return () => {
      if (initializationRef.current) {
        initializationRef.current = false;
      }
    };
  }, []);

  return {
    isVideoReady,
    isInitializingVideo,
    initializeVideoClient: initializeVideo,
    ensureVideoReady,
    disposeVideo,
  };
};