import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ScrollView, Easing } from 'react-native';
import { RegularText } from './../common/text';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constant/color';

const EmptyFavourites = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <RegularText style={styles.headerText}>Favourites</RegularText>
      </View>

      {/* Horizontal List with Ghost Items */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <View key={item} style={styles.ghostItem}>
            <View style={styles.ghostAvatar}>
              <Ionicons 
                name="person-outline" 
                size={20} 
                color={COLORS.gray + '60'} 
              />
            </View>
            <View style={styles.ghostName} />
          </View>
        ))}
      </ScrollView>

      {/* Subtle Empty Indicator */}
      <View style={styles.emptyIndicator}>
        <Ionicons 
          name="add-circle" 
          size={16} 
          color={COLORS.brand} 
        />
        <RegularText style={styles.emptyMessage}>
          Tap heart to add favourites
        </RegularText>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    position: 'relative',
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.gray,
  },
  listContainer: {
    paddingHorizontal: 18,
    paddingVertical: 4,
  },
  ghostItem: {
    alignItems: "center",
    gap: 8,
    width: 75,
    marginRight: 14,
    opacity: 0.4,
  },
  ghostAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.gray + '30',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.gray + '20',
  },
  ghostName: {
    width: 50,
    height: 10,
    borderRadius: 3,
    backgroundColor: COLORS.gray + '15',
  },
  emptyIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -80 }, { translateY: -10 }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.gray + '10',
  },
  emptyMessage: {
    fontSize: 13,
    color: COLORS.gray + '60',
    fontWeight: '500',
  },
});

export default EmptyFavourites;