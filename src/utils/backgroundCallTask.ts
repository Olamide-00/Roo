
import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';
import * as Notifications from 'expo-notifications';

const BACKGROUND_CALL_TASK = 'background-call-check';

// Configure notifications for incoming calls
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    priority: Notifications.AndroidNotificationPriority.HIGH,
  }),
});

// Define background task
TaskManager.defineTask(BACKGROUND_CALL_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Background task error:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }

  try {
    console.log('Background call check executing...');
    
    // Here you would typically check for pending calls
    // Since we can't directly access your video client in background,
    // we'll rely on push notifications or periodic checks
    
    // Example: Check for missed calls or pending notifications
    const pendingNotifications = await Notifications.getAllScheduledNotificationsAsync();
    console.log('Pending notifications:', pendingNotifications.length);
    
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (taskError) {
    console.error('Background task execution error:', taskError);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

// Register background fetch
export const registerBackgroundFetch = async () => {
  try {
    const status = await BackgroundFetch.getStatusAsync();
    if (status === BackgroundFetch.BackgroundFetchStatus.Available) {
      await BackgroundFetch.registerTaskAsync(BACKGROUND_CALL_TASK, {
        minimumInterval: 15000, // 15 seconds
        stopOnTerminate: false,
        startOnBoot: true,
      });
      console.log('Background fetch registered successfully');
    } else {
      console.log('Background fetch not available:', status);
    }
  } catch (error) {
    console.error('Failed to register background fetch:', error);
  }
};

// Unregister background fetch
export const unregisterBackgroundFetch = async () => {
  try {
    await BackgroundFetch.unregisterTaskAsync(BACKGROUND_CALL_TASK);
    console.log('Background fetch unregistered');
  } catch (error) {
    console.error('Failed to unregister background fetch:', error);
  }
};

// Show incoming call notification
export const showIncomingCallNotification = async (callerName, isVideoCall) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: isVideoCall ? 'Incoming Video Call' : 'Incoming Voice Call',
        body: `${callerName} is calling...`,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
        categoryIdentifier: 'incoming-call',
        data: {
          type: 'incoming-call',
          callerName,
          isVideoCall,
        },
      },
      trigger: null, // Show immediately
    });
  } catch (error) {
    console.error('Failed to show call notification:', error);
  }
};