import { useEffect, useRef } from 'react';
import { useDataStore } from '../store/useData.store';
import { useStreamToken } from '../api/hook/useStreamToken';
import { 
  initializeVideoClient, 
  setupIncomingCallListener, 
  getVideoClient, 
  setCurrentUser,
  disposeVideoClientForUser 
} from '../services/callServices';
import { navigateToStack } from '../navigation/navigationRef'; 

export const GlobalVideoManager = () => {
  const user = useDataStore((state) => state.userData);
  const { getValidToken, currentStreamToken } = useStreamToken();
  const isInitializedRef = useRef(false);
  const isInitializingRef = useRef(false);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  const log = (message: string) => {
    console.log(`🎥 GlobalVideoManager [${user?.id?.substring(0, 8)}]: ${message}`);
  };

  // Initialize everything when user is ready
  useEffect(() => {
    if (!user?.id || isInitializedRef.current || isInitializingRef.current) {
      return;
    }

    const initialize = async () => {
      try {
        isInitializingRef.current = true;
        log(`Initializing for user: ${user.id}`);

        // Set current user first
        setCurrentUser(user.id);

        // Get token
        let token = currentStreamToken;
        if (!token) {
          log('Getting fresh token...');
          token = await getValidToken();
        }

        if (!token) {
          throw new Error('No token available');
        }

        // Get user display name
        const userName = user.userName || user.name || user.displayName || user.id;
        log(`Using display name: ${userName}`);

        // Initialize video client
        log('Initializing video client...');
        await initializeVideoClient(user.id, token, userName);

        // Set up incoming call listener
        log('Setting up incoming call listener...');
        const unsubscribe = setupIncomingCallListener(user.id, (call, isVideoCall, callerInfo) => {
          log(`📞 INCOMING CALL from ${callerInfo.callerName} (${callerInfo.callerId})`);
          
          // Navigate to ringing screen using nested navigation
          navigateToStack('RingingScreen', {
            callData: call,
            isVideoCall,
            recipientName: callerInfo.callerName || 'Unknown Caller',
            recipientAvatar: callerInfo.callerAvatar,
            recipientId: callerInfo.callerId,
            currentUserId: user.id,
            isIncoming: true
          });
        });

        unsubscribeRef.current = unsubscribe;
        isInitializedRef.current = true;
        log('✅ Initialization complete - ready to receive calls');

      } catch (error: any) {
        log(`❌ Initialization failed: ${error.message}`);
        // Reset and retry after 5 seconds
        setTimeout(() => {
          isInitializingRef.current = false;
          isInitializedRef.current = false;
        }, 5000);
      } finally {
        isInitializingRef.current = false;
      }
    };

    initialize();

    // Cleanup on unmount or user change
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
      if (user?.id) {
        // Don't dispose immediately, wait a bit in case it's a quick user switch
        setTimeout(() => {
          if (user.id && isInitializedRef.current) {
            log('Cleaning up video client for user');
            disposeVideoClientForUser(user.id);
          }
        }, 1000);
      }
      isInitializedRef.current = false;
    };
  }, [user?.id, currentStreamToken, getValidToken]);

  // Update current user when user changes
  useEffect(() => {
    if (user?.id) {
      setCurrentUser(user.id);
    }
  }, [user?.id]);

  // Debug logging
  useEffect(() => {
    if (!__DEV__) return;

    const debugInterval = setInterval(() => {
      const client = getVideoClient();
      log(`Status - Client: ${!!client}, Initialized: ${isInitializedRef.current}`);
    }, 30000);

    return () => clearInterval(debugInterval);
  }, [user?.id]);

  return null;
};