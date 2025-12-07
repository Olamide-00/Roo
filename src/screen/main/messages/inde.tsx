// import React, { useEffect, useState } from "react";
// import {
//   View,
//   FlatList,
//   TouchableOpacity,
//   Image,
//   Text,
//   RefreshControl,
//   ActivityIndicator,
//   TextInput,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { Ionicons } from "@expo/vector-icons";
// import { StreamChat } from "stream-chat";
// import { SafeAreaView } from "react-native-safe-area-context";

import { Text, View } from "react-native";

// import { styles } from "./style";
// import { COLORS } from "../../../constant/color";
// import { BoldText, RegularText } from "../../../component/common/text";
// import { useDataStore, useStreamToken } from "../../../store/useData.store";
// import { useChatList } from "./hooks/useChatList";
// import { ChatListHeader } from "./component/chatListHeader";
// import { ChatListItem } from "./component/chatListItem";
// import { EmptyState } from "./component/emptyState";
// import { WhatsAppChatListSkeleton } from "./component/loading";

// const client = StreamChat.getInstance("cqp23z2u2u68");

// export interface ChatListData {
//   id: string;
//   threadId: string;
//   name: string;
//   avatar: string;
//   lastMessage: string;
//   lastMessageTime: Date;
//   unreadCount: number;
//   isOnline: boolean;
//   otherUserId: string;
//   lastMessageSender?: string;
//   isTyping?: boolean;
// }

// const ChatListScreen = () => {
//   const navigation = useNavigation();
//   const user = useDataStore((state) => state.userData);
//   const streamToken = useStreamToken();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isSearchVisible, setIsSearchVisible] = useState(false);

//   const {
//     chats,
//     isLoading,
//     isRefreshing,
//     error,
//     isConnected,
//     totalUnreadCount,
//     refreshChats,
//     searchChats,
//     markAsRead,
//   } = useChatList({
//     userId: user?.id || "",
//     streamToken: streamToken || "",
//   });

//   // Filter chats based on search query
//   const filteredChats = searchQuery.trim()
//     ? chats.filter((chat) =>
//         chat.name.toLowerCase().includes(searchQuery.toLowerCase()),
//       )
//     : chats;

//   const handleChatPress = async (chat: ChatListData) => {
//     // Mark as read when opening chat
//     await markAsRead(chat.threadId);

//     navigation.navigate("StackNavigation", {
//       screen: "ChatScreen",
//       params: {
//         threadId: chat.threadId,
//         name: chat.name,
//         avatar: chat.avatar,
//         userId2: chat.otherUserId,
//       },
//     });
//   };

//   const handleSearch = (query: string) => {
//     setSearchQuery(query);
//     if (query.trim()) {
//       searchChats(query);
//     }
//   };

//   const toggleSearch = () => {
//     setIsSearchVisible(!isSearchVisible);
//     if (isSearchVisible) {
//       setSearchQuery("");
//     }
//   };

//   const handleNewChat = () => {
//     navigation.navigate("Home");
//   };

//   const renderChatItem = ({ item }: { item: ChatListData }) => (
//     <ChatListItem
//       chat={item}
//       onPress={() => handleChatPress(item)}
//       currentUserId={user?.id || ""}
//     />
//   );

//   const renderHeader = () => (
//     <ChatListHeader
//       totalUnreadCount={totalUnreadCount}
//       isConnected={isConnected}
//       onSearchPress={toggleSearch}
//       onNewChatPress={handleNewChat}
//       isSearchVisible={isSearchVisible}
//       searchQuery={searchQuery}
//       onSearchChange={handleSearch}
//       onSearchCancel={toggleSearch}
//     />
//   );

//   if (isLoading && chats.length === 0) {
//     return <WhatsAppChatListSkeleton/>;
//   }

//   if (error && chats.length === 0) {
//     return (
//       <SafeAreaView style={styles.container}>
//         {renderHeader()}
//         <View style={styles.errorContainer}>
//           <Ionicons name="cloud-offline" size={64} color={COLORS.gray} />
//           <BoldText style={styles.errorTitle}>Connection Error</BoldText>
//           <RegularText style={styles.errorMessage}>{error}</RegularText>
//           <TouchableOpacity style={styles.retryButton} onPress={refreshChats}>
//             <BoldText style={styles.retryButtonText}>Try Again</BoldText>
//           </TouchableOpacity>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {renderHeader()}

//       <FlatList
//         data={filteredChats}
//         keyExtractor={(item) => item.id}
//         renderItem={renderChatItem}
//         refreshControl={
//           <RefreshControl
//             refreshing={isRefreshing}
//             onRefresh={refreshChats}
//             colors={[COLORS.primary]}
//             tintColor={COLORS.primary}
//           />
//         }
//         ListEmptyComponent={
//           <EmptyState
//             isSearching={!!searchQuery.trim()}
//             searchQuery={searchQuery}
//             onNewChat={handleNewChat}
//           />
//         }
//         ItemSeparatorComponent={() => <View style={styles.separator} />}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={
//           filteredChats.length === 0 ? styles.emptyContainer : undefined
//         }
//       />

//       {/* Floating Action Button for New Chat */}
//       <TouchableOpacity style={styles.fab} onPress={handleNewChat}>
//         <Ionicons name="chatbubble" size={24} color="white" />
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// };

// export default ChatListScreen;

export default function ChatListScreen() {
  return (
    <View>
      <Text>Chat Screen Placeholder</Text>
    </View>
  );
}
