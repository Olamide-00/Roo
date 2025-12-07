import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  Animated,
  Modal,
  Platform,
} from 'react-native';
import { COLORS } from '../../constant/color';

const { width, height } = Dimensions.get('window');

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

const FavouriteSkeleton = () => {
  const modalSlideAnim = useRef(new Animated.Value(height)).current;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <SkeletonItem width={120} height={28} borderRadius={6} />
        <SkeletonItem width={60} height={32} borderRadius={12} />
      </View>

      {/* Horizontal List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <View key={item} style={styles.favItemContainer}>
            <View style={styles.imageWrapper}>
              <SkeletonItem width={64} height={64} borderRadius={32} />
            </View>
            <SkeletonItem width={50} height={12} borderRadius={4} />
          </View>
        ))}
      </ScrollView>

      {/* Modal Skeleton (optional - if you want to show modal skeleton too) */}
      <Modal visible={false} transparent animationType="none">
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.modalContainer,
              { transform: [{ translateY: modalSlideAnim }] },
            ]}
          >
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <SkeletonItem width={140} height={24} borderRadius={6} />
              <SkeletonItem width={36} height={36} borderRadius={18} />
            </View>

            {/* Grid List */}
            <View style={styles.gridContainer}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <View key={item} style={styles.gridItem}>
                  <SkeletonItem width={50} height={50} borderRadius={25} />
                  <View style={styles.gridItemInfo}>
                    <SkeletonItem width={100} height={16} borderRadius={4} />
                  </View>
                  <SkeletonItem width={18} height={18} borderRadius={9} />
                </View>
              ))}
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 18,
  },
  listContainer: {
    paddingHorizontal: 18,
    paddingVertical: 4,
    gap: 14,
  },
  favItemContainer: {
    alignItems: 'center',
    gap: 8,
    width: 75,
  },
  imageWrapper: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.85,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  gridContainer: {
    paddingHorizontal: 20,
  },
  gridItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  gridItemInfo: {
    flex: 1,
  },
});

export default FavouriteSkeleton;