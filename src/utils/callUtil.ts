import { 
  startVoiceCall, 
  startVideoCall,
  ensureVideoClientInitialized
} from '../services/callServices';

interface StartCallParams {
  userId: string;
  userId2: string;
  isVideoReady: boolean;
  ensureVideoReady: () => Promise<boolean>;
  onNavigateToCall: (callData: any, isVideoCall: boolean) => void;
  recipientName: string;
  recipientAvatar: string;
}

export const handleStartCall = async (
  isVideoCall: boolean,
  params: StartCallParams
): Promise<void> => {
  const {
    userId,
    userId2,
    isVideoReady,
    ensureVideoReady,
    onNavigateToCall,
    recipientName,
    recipientAvatar,
  } = params;

  try {
    console.log(`Starting ${isVideoCall ? 'video' : 'voice'} call...`);

    // Ensure video client is ready
    if (!isVideoReady) {
      console.log("Video client not ready, ensuring it's initialized...");
      const ready = await ensureVideoReady();
      if (!ready) {
        throw new Error("Failed to initialize video client");
      }
    }

    // Double-check video client is initialized
    await ensureVideoClientInitialized();

    // Start the call
    let call;
    if (isVideoCall) {
      call = await startVideoCall(userId, userId2);
    } else {
      call = await startVoiceCall(userId, userId2);
    }

    console.log("Call started successfully:", call.id);
    
    // Pass only the necessary call data, not the full call object
    const callData = {
      id: call.id,
      type: isVideoCall ? 'video' : 'audio',
      createdBy: userId,
      members: [userId, userId2],
    };
    
    // Navigate to RingingScreen with call data
    onNavigateToCall(callData, isVideoCall);
    
  } catch (error) {
    console.error(`Failed to start ${isVideoCall ? 'video' : 'voice'} call:`, error);
    throw error;
  }
};