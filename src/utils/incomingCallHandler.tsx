import { useDataStore } from '../store/useData.store';
import { useEffect, useRef, useCallback } from "react";
import { setupIncomingCallListener, getVideoClient } from '../services/callServices';
import { navigate } from '../navigation/navigationRef';


export default function IncomingCallHandler() {
  const user = useDataStore((state) => state.userData);
  const unsubscribeRef = useRef<(() => void) | null>(null);
  const isSetupRef = useRef(false);

  const logDebug = useCallback((message: string, data?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] CallListener: ${message}`, data || '');
  }, []);

  const setupCallListener = useCallback(() => {
    // Skip if already setup
    if (isSetupRef.current && unsubscribeRef.current) {
      return;
    }

    const videoClient = getVideoClient();
    
    if (!videoClient || !user?.id) {
      logDebug('Setup skipped - waiting for requirements', {
        hasVideoClient: !!videoClient,
        hasUser: !!user?.id
      });
      return;
    }

    try {
      logDebug(`Setting up call listener for user: ${user.id}`);
      
      // Cleanup existing listener if any
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }

      const unsubscribe = setupIncomingCallListener((call, isVideoCall, callerInfo) => {
        logDebug('INCOMING CALL DETECTED!', {
          callId: call.id,
          isVideoCall,
          callerName: callerInfo.callerName
        });

        navigate("RingingScreen", {
          callData: call,
          isVideoCall,
          recipientName: callerInfo.callerName || 'Unknown Caller',
          recipientAvatar: callerInfo.callerAvatar,
          recipientId: callerInfo.callerId,
          currentUserId: user.id,
          isIncoming: callerInfo.callerId !== user.id, // true for recipient, false for caller
        });
      });

      unsubscribeRef.current = unsubscribe;
      isSetupRef.current = true;
      logDebug('Call listener setup successfully');

    } catch (error: any) {
      logDebug('Failed to setup call listener', error.message);
    }
  }, [user?.id, logDebug]);

  // Setup call listener when user and video client are ready
  useEffect(() => {
    if (!user?.id) {
      logDebug('Waiting for user authentication...');
      return;
    }

    // Try to setup immediately
    setupCallListener();

    // Retry periodically until successful
    const retryInterval = setInterval(() => {
      if (!isSetupRef.current) {
        setupCallListener();
      } else {
        clearInterval(retryInterval);
      }
    }, 5000);

    return () => {
      clearInterval(retryInterval);
    };
  }, [user?.id, setupCallListener]);

  // Cleanup on user change
  useEffect(() => {
    return () => {
      if (unsubscribeRef.current) {
        logDebug('Cleaning up call listener');
        unsubscribeRef.current();
        unsubscribeRef.current = null;
        isSetupRef.current = false;
      }
    };
  }, [user?.id, logDebug]);

 
  useEffect(() => {
    if (!__DEV__) return;

    const healthInterval = setInterval(() => {
      const videoClient = getVideoClient();
      logDebug('Health Check', {
        userId: user?.id?.substring(0, 8),
        hasVideoClient: !!videoClient,
        hasListener: !!unsubscribeRef.current,
        isSetup: isSetupRef.current
      });

     
      if (videoClient && !isSetupRef.current) {
        logDebug('Video client available, attempting setup...');
        setupCallListener();
      }
    }, 15000);

    return () => clearInterval(healthInterval);
  }, [user?.id, setupCallListener, logDebug]);

  return null;
}