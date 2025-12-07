import { AppState, AppStateStatus } from 'react-native';
import { useEffect, useRef } from 'react';
import { getVideoClient, setupIncomingCallListener } from '../services/callServices';
import { navigate } from '../navigation/navigationRef';
import { useDataStore } from '../store/useData.store';

// Background task registration (you'll need to install expo-background-fetch)
import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';

const BACKGROUND_CALL_TASK = 'background-call-check';

// Register background task
TaskManager.defineTask(BACKGROUND_CALL_TASK, async () => {
  try {
    console.log('Background call check running...');
    
    // Check for pending calls or maintain connection
    const videoClient = getVideoClient();
    if (videoClient) {
      // Keep connection alive
      console.log('Video client active in background');
    }
    
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('Background task error:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

export const useBackgroundCallHandler = () => {
  const user = useDataStore((state) => state.userData);
  const appState = useRef(AppState.currentState);
  const backgroundListenerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Register background fetch
    const registerBackgroundFetch = async () => {
      try {
        await BackgroundFetch.registerTaskAsync(BACKGROUND_CALL_TASK, {
          minimumInterval: 15000, // 15 seconds
          stopOnTerminate: false,
          startOnBoot: true,
        });
        console.log('Background fetch registered');
      } catch (error) {
        console.error('Background fetch registration failed:', error);
      }
    };

    registerBackgroundFetch();

    // Handle app state changes
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      console.log('App state changed:', appState.current, '→', nextAppState);
      
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // App came to foreground
        console.log('App came to foreground - reinitializing call listener');
        setupCallListenerIfNeeded();
      } else if (nextAppState.match(/inactive|background/)) {
        // App went to background
        console.log('App went to background - maintaining minimal connection');
        maintainBackgroundConnection();
      }
      
      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    // Setup initial call listener
    setupCallListenerIfNeeded();

    return () => {
      subscription?.remove();
      if (backgroundListenerRef.current) {
        backgroundListenerRef.current();
      }
    };
  }, [user?.id]);

  const setupCallListenerIfNeeded = () => {
    const videoClient = getVideoClient();
    
    if (videoClient && user?.id && !backgroundListenerRef.current) {
      console.log('Setting up call listener for background handling');
      
      const unsubscribe = setupIncomingCallListener((call, isVideoCall, callerInfo) => {
        console.log('Incoming call in background handler:', call.id);
        
        // Always navigate to ringing screen, regardless of app state
        navigate("RingingScreen", {
          callData: call,
          isVideoCall,
          recipientName: callerInfo.callerName || 'Unknown Caller',
          recipientAvatar: callerInfo.callerAvatar,
          recipientId: callerInfo.callerId,
          currentUserId: user.id,
          isIncoming: true
        });
      });

      backgroundListenerRef.current = unsubscribe;
    }
  };

  const maintainBackgroundConnection = () => {
    // Keep video client connection active in background
    const videoClient = getVideoClient();
    if (videoClient) {
      console.log('Maintaining video client connection in background');
      // The connection should stay active automatically
      // but we can add periodic health checks here if needed
    }
  };
};

export default useBackgroundCallHandler;