import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, ScrollView, Animated } from 'react-native';
import { COLORS } from '../../constant/color';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2; 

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
          backgroundColor: COLORS.gray + '30',
          opacity,
        },
        style,
      ]}
    />
  );
};

const ForYouSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Header Skeleton */}
      <View style={styles.header}>
        <View>
          <SkeletonItem width={120} height={32} borderRadius={8} />
          <View style={{ height: 6 }} />
          <SkeletonItem width={80} height={14} borderRadius={4} />
        </View>
        <SkeletonItem width={52} height={44} borderRadius={16} />
      </View>

      {/* Quick Filters Skeleton */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.quickFiltersContainer}
        contentContainerStyle={styles.quickFiltersContent}
      >
        {[1, 2, 3].map((item) => (
          <View key={item} style={{ marginRight: 20 }}>
            <SkeletonItem width={80} height={32} borderRadius={25} />
          </View>
        ))}
      </ScrollView>

      {/* Grid Skeleton - 2 columns */}
      <View style={styles.gridContainer}>
        {/* First row */}
        <View style={styles.row}>
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
          
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Second row */}
        <View style={styles.row}>
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
          
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Third row (if needed for 6 items) */}
        <View style={styles.row}>
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
          
          <View style={styles.column}>
            <View style={styles.cardSkeleton}>
              <View style={styles.imageContainer}>
                <SkeletonItem width="100%" height="100%" borderRadius={0} />
                <View style={styles.likeButtonContainer}>
                  <SkeletonItem width={44} height={44} borderRadius={22} />
                </View>
              </View>
              <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                  <SkeletonItem width={80} height={18} borderRadius={4} />
                  <SkeletonItem width={30} height={16} borderRadius={4} />
                </View>
                <View style={{ height: 8 }} />
                <SkeletonItem width={60} height={13} borderRadius={4} />
                <View style={{ height: 12 }} />
                <View style={styles.interestsContainer}>
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                  <View style={{ width: 6 }} />
                  <SkeletonItem width={40} height={20} borderRadius={12} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  quickFiltersContainer: {
    marginBottom: 16,
  },
  quickFiltersContent: {
    paddingHorizontal: 20,
  },
  gridContainer: {
    // paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 16,
  },
  column: {
    width: COLUMN_WIDTH,
  },
  cardSkeleton: {
    height: 300,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  imageContainer: {
    width: '100%',
    height: '65%',
    position: 'relative',
  },
  likeButtonContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  infoContainer: {
    padding: 8,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  interestsContainer: {
    flexDirection: 'row',
  },
});

export default ForYouSkeleton;