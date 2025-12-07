import React from "react";
import { View, Animated } from "react-native";
import { StreamChat } from "stream-chat";
import {
  Chat,
  Channel,
  MessageList,
  MessageInput,
  OverlayProvider,
} from "stream-chat-expo";

interface ChatContainerProps {
  client: StreamChat;
  channel: any;
  keyboardOffset: Animated.Value;
  chatContainerStyle?: any;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  client,
  channel,
  keyboardOffset,
  chatContainerStyle,
}) => {
  // Guard against undefined client or channel
  if (!client || !channel) {
    console.warn("ChatContainer: Missing client or channel");
    return null;
  }

  // Ensure client is properly connected
  if (!client.userID) {
    console.warn("ChatContainer: Client not connected");
    return null;
  }

  return (
    <Animated.View
      style={[
        chatContainerStyle,
        {
          transform: [{ translateY: keyboardOffset }],
        },
      ]}
    >
      <OverlayProvider>
        <Chat client={client}>
          <Channel
            channel={channel}
            keyboardVerticalOffset={0}
            disableKeyboardCompatibleView={true}
          >
            <View style={{ flex: 1 }}>
              <MessageList />
              <MessageInput />
            </View>
          </Channel>
        </Chat>
      </OverlayProvider>
    </Animated.View>
  );
};
