
import { useEffect } from 'react';
import { useDataStore } from '../store/useData.store';
import { useStreamToken } from '../api/hook/useStreamToken';
import { initializeVideoClient } from '../services/callServices';

export const VideoClientInitializer = () => {
  const user = useDataStore((state) => state.userData);
  const { getValidToken, isTokenValid, currentStreamToken } = useStreamToken();

  useEffect(() => {
    const initializeVideo = async () => {
      if (!user?.id) {
        console.log("No user ID available, skipping video client initialization");
        return;
      }

      try {
        // Get or refresh token
        let token = currentStreamToken;
        if (!isTokenValid(token)) {
          console.log("Getting fresh token for video client initialization");
          token = await getValidToken();
        }

        if (token) {
          console.log("Initializing video client globally for user:", user.id);
          await initializeVideoClient(user.id, token);
          console.log("Global video client initialization completed");
        } else {
          console.error("No valid token available for video client initialization");
        }
      } catch (error) {
        console.error("Failed to initialize video client globally:", error);
      }
    };

    // Initialize video client when user is available
    if (user?.id) {
      initializeVideo();
    }
  }, [user?.id, getValidToken, isTokenValid, currentStreamToken]);

  return null;
};

