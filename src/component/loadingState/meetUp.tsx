import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../../constant/color';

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

export const MeetupCardSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      {/* Image with overlay */}
      <View style={styles.imageContainer}>
        <SkeletonItem width="100%" height={180} borderRadius={0} />
        <View style={styles.overlay} />
        
        {/* Badges */}
        <View style={styles.badgeContainer}>
          <View style={[styles.badge, styles.categoryBadge]}>
            <SkeletonItem width={50} height={20} borderRadius={10} />
          </View>
          <View style={[styles.badge, styles.typeBadge]}>
            <SkeletonItem width={70} height={20} borderRadius={10} />
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title */}
        <SkeletonItem width="85%" height={22} borderRadius={6} style={styles.title} />
        
        {/* Location */}
        <View style={styles.detailRow}>
          <SkeletonItem width={16} height={16} borderRadius={8} />
          <SkeletonItem width="65%" height={14} borderRadius={4} style={styles.detailText} />
        </View>
        
        {/* Date & Time */}
        <View style={styles.detailRow}>
          <SkeletonItem width={16} height={16} borderRadius={8} />
          <SkeletonItem width={80} height={14} borderRadius={4} style={styles.detailText} />
          <View style={styles.spacer} />
          <SkeletonItem width={16} height={16} borderRadius={8} />
          <SkeletonItem width={60} height={14} borderRadius={4} style={styles.detailText} />
        </View>
        
        {/* Attendees */}
        <View style={styles.detailRow}>
          <SkeletonItem width={16} height={16} borderRadius={8} />
          <SkeletonItem width={120} height={14} borderRadius={4} style={styles.detailText} />
        </View>
        
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <SkeletonItem width="100%" height={6} borderRadius={3} />
        </View>
        
        {/* Button */}
        <View style={styles.buttonSkeleton}>
          <SkeletonItem width="100%" height={46} borderRadius={12} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 180,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  badgeContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  badge: {
    backgroundColor: COLORS.white + '90',
    padding: 6,
    borderRadius: 12,
  },
  categoryBadge: {
    marginRight: 8,
  },
  typeBadge: {
    marginLeft: 'auto',
  },
  content: {
    padding: 16,
    gap: 14,
  },
  title: {
    marginBottom: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    marginLeft: 4,
  },
  spacer: {
    width: 16,
  },
  progressContainer: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gray + '15',
    overflow: 'hidden',
  },
  buttonSkeleton: {
    marginTop: 4,
  },
});

export default MeetupCardSkeleton;