import { createNavigationContainerRef } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: undefined;
  StackNavigation: undefined;
};

export type StackNavigationParamList = {
  GetStarted: undefined;
  ChatScreen: any;
  Details: { item: any };
  RingingScreen: {
    callData: any;
    isVideoCall: boolean;
    recipientName: string;
    recipientAvatar?: string;
    recipientId: string;
    currentUserId: string;
    isIncoming: boolean;
  };
  CallScreen: {
    call: any;
    isVideoCall: boolean;
    recipientName: string;
    recipientAvatar?: string;
  };
};

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

// For nested navigation
export function navigateToStack<T extends keyof StackNavigationParamList>(
  screen: T,
  params?: StackNavigationParamList[T]
) {
  console.log('🚀 Navigation: Attempting to navigate to StackNavigation', screen, params);
  
  if (navigationRef.isReady()) {
    try {
      navigationRef.navigate('StackNavigation', { 
        screen, 
        params 
      });
      console.log('✅ Navigation: Successfully navigated to StackNavigation', screen);
    } catch (error) {
      console.error('❌ Navigation error:', error);
      // Fallback: try direct navigation
      try {
        (navigationRef as any).navigate(screen, params);
        console.log('✅ Navigation: Fallback successful');
      } catch (fallbackError) {
        console.error('❌ Fallback navigation error:', fallbackError);
      }
    }
  } else {
    console.warn('⚠️ Navigation: Not ready, cannot navigate to StackNavigation', screen);
    // Retry after a short delay
    setTimeout(() => {
      if (navigationRef.isReady()) {
        navigateToStack(screen, params);
      }
    }, 100);
  }
}

// For direct navigation (backward compatibility)
export function navigate<T extends keyof RootStackParamList>(
  name: T,
  params?: RootStackParamList[T]
) {
  console.log('Navigation: Attempting to navigate to', name);
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
    console.log('Navigation: Successfully navigated to', name);
  } else {
    console.warn('Navigation: Not ready, cannot navigate to', name);
  }
}