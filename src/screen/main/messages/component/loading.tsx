import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ScrollView } from 'react-native';
import { COLORS } from '../../../../constant/color';

const SkeletonItem = ({ width, height, borderRadius = 4, style = {} }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: COLORS.gray + '25',
          opacity,
        },
        style,
      ]}
    />
  );
};

const ChatListItemSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Avatar Skeleton */}
      <View style={styles.avatarContainer}>
        <SkeletonItem width={50} height={50} borderRadius={25} />
        {/* Online indicator placeholder */}
        <View style={styles.onlineIndicator} />
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        {/* Top Row - Name and Time */}
        <View style={styles.topRow}>
          <SkeletonItem width="60%" height={16} borderRadius={8} />
          <SkeletonItem width={40} height={12} borderRadius={6} />
        </View>

        {/* Bottom Row - Message and Status */}
        <View style={styles.bottomRow}>
          <View style={styles.messageContainer}>
            <SkeletonItem width="70%" height={14} borderRadius={6} />
          </View>
          {/* Message status indicator */}
          <View style={styles.statusContainer}>
            <SkeletonItem width={16} height={16} borderRadius={8} />
          </View>
        </View>
      </View>
    </View>
  );
};

// Main skeleton component that fills half the screen
export const WhatsAppChatListSkeleton: React.FC = () => {
  return (
    <View style={screenStyles.container}>
      {/* Search bar skeleton */}
      <View style={screenStyles.searchContainer}>
        <View style={screenStyles.searchBar}>
          <SkeletonItem width={20} height={20} borderRadius={10} />
          <SkeletonItem width="70%" height={16} borderRadius={8} />
          <SkeletonItem width={20} height={20} borderRadius={10} />
        </View>
      </View>

      {/* Chat list with multiple items */}
      <ScrollView 
        style={screenStyles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* First section with unread messages */}
        <View style={screenStyles.section}>
          <View style={screenStyles.sectionHeader}>
            <SkeletonItem width={100} height={14} borderRadius={7} />
          </View>
          {[1, 2, 3].map((item) => (
            <ChatListItemSkeleton key={`unread-${item}`} />
          ))}
        </View>

        {/* Main chat list */}
        <View style={screenStyles.section}>
          <View style={screenStyles.sectionHeader}>
            <SkeletonItem width={80} height={14} borderRadius={7} />
          </View>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <ChatListItemSkeleton key={`chat-${item}`} />
          ))}
        </View>

        {/* Archived chats section */}
        <View style={screenStyles.section}>
          <View style={screenStyles.sectionHeader}>
            <SkeletonItem width={120} height={14} borderRadius={7} />
          </View>
          {[1, 2].map((item) => (
            <ChatListItemSkeleton key={`archived-${item}`} />
          ))}
        </View>
      </ScrollView>

      {/* New chat button skeleton */}
      <View style={screenStyles.newChatButton}>
        <SkeletonItem width={24} height={24} borderRadius={12} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  avatarContainer: {
    marginRight: 12,
    position: 'relative',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.gray + '20',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  messageContainer: {
    flex: 1,
  },
  statusContainer: {
    width: 16,
    height: 16,
  },
});

const screenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    maxHeight: '60%', // About half to 60% of screen height
    minHeight: 400, // Minimum height to ensure good visibility
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray + '10',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  listContainer: {
    flex: 1,
  },
  section: {
    marginBottom: 8,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.gray + '05',
  },
  newChatButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.brand + '20',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

// Alternative: Compact version for smaller screens
export const CompactChatListSkeleton: React.FC = () => {
  return (
    <View style={compactStyles.container}>
      {/* Search bar */}
      <View style={compactStyles.searchBar}>
        <SkeletonItem width={18} height={18} borderRadius={9} />
        <SkeletonItem width="75%" height={14} borderRadius={7} />
      </View>

      {/* Chat list */}
      <View style={compactStyles.list}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
          <View key={item} style={compactStyles.listItem}>
            <SkeletonItem width={44} height={44} borderRadius={22} />
            <View style={compactStyles.listContent}>
              <SkeletonItem width="60%" height={14} borderRadius={7} />
              <SkeletonItem width="40%" height={12} borderRadius={6} />
            </View>
            <SkeletonItem width={12} height={12} borderRadius={6} />
          </View>
        ))}
      </View>
    </View>
  );
};

const compactStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    maxHeight: '55%',
    minHeight: 350,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  list: {
    flex: 1,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingHorizontal: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  listContent: {
    flex: 1,
    gap: 6,
  },
});

