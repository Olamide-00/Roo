import React, { useState, useRef, useCallback } from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
  Animated,
  Modal,
  Dimensions,
  Platform,
} from "react-native";
import { BoldText, RegularText } from "./common/text";
import { Image } from "expo-image";
import { COLORS } from "../constant/color";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import FavouriteSkeleton from "./loadingState/fav";
import EmptyFavourites from "./loadingState/emptyFav";

const { width, height } = Dimensions.get("window");

interface FavItem {
  id?: number | string;
  photos?: any[];
  UserName?: string;
  userName?: string;
  bio?: string;
  location?: string;
  status?: string | null;
  interests?: string[];
  avatar?: any;
  isFavourite?: boolean;
}

interface RenderItemProps {
  item: FavItem;
  index: number;
}

interface FavouriteProps {
  favourites: FavItem[];
  isLoading?: boolean;
}

const sanitizeUserData = (item: FavItem) => {
  const { lastSeen, isOnline, ...safeData } = item;
  return {
    ...safeData,
    name: safeData.UserName || safeData.userName || "Unknown User",
    photos: safeData.photos || [],
    interests: safeData.interests || [],
    isFavourite: safeData.isFavourite || false,
  };
};

const Favourite = ({ favourites, isLoading }: FavouriteProps) => {
  // First check for loading state
  if (isLoading) {
    return <FavouriteSkeleton />;
  }

  // Then check for empty favourites
  if (!favourites || favourites.length === 0) {
    return <EmptyFavourites />;
  }

  // Now call hooks (they'll only be called when not loading and not empty)
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showAllModal, setShowAllModal] = useState(false);
  const modalSlideAnim = useRef(new Animated.Value(height)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleItemPress = useCallback(
    (item: FavItem) => {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      const sanitizedItem = sanitizeUserData(item);
      navigation.navigate("StackNavigation", {
        screen: "Details",
        params: { item: sanitizedItem },
      });
    },
    [scaleAnim, navigation]
  );

  const openAllFavourites = useCallback(() => {
    setShowAllModal(true);
    Animated.timing(modalSlideAnim, {
      toValue: 0,
      useNativeDriver: true,
      duration: 300,
    }).start();
  }, [modalSlideAnim]);

  const closeAllFavourites = useCallback(() => {
    Animated.timing(modalSlideAnim, {
      toValue: height,
      useNativeDriver: true,
      duration: 250,
    }).start(() => {
      setShowAllModal(false);
    });
  }, [modalSlideAnim]);

  const handleUserSelect = useCallback(
    (user: FavItem) => {
      closeAllFavourites();
      const sanitizedItem = sanitizeUserData(user);
      setTimeout(() => {
        navigation.navigate("StackNavigation", {
          screen: "Details",
          params: { item: sanitizedItem },
        });
      }, 300);
    },
    [closeAllFavourites, navigation]
  );

  const renderFavouriteItem = useCallback(
    ({ item, index }: RenderItemProps) => (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          key={item.id || index}
          style={styles.favItemContainer}
          onPress={() => handleItemPress(item)}
          activeOpacity={0.7}
        >
          <View style={styles.imageWrapper}>
            {/* <Image
              source={item?.avatar || require("../../assets/image/photo2.png")}
              style={styles.photo}
              transition={200}
              contentFit="cover"
            /> */}
          </View>
          <RegularText style={styles.userName} numberOfLines={1}>
            {item.UserName || item.userName || "Unknown"}
          </RegularText>
        </TouchableOpacity>
      </Animated.View>
    ),
    [scaleAnim, handleItemPress]
  );

  const renderGridItem = useCallback(
    ({ item, index }: { item: FavItem; index: number }) => (
      <TouchableOpacity
        style={styles.gridItem}
        onPress={() => handleUserSelect(item)}
        activeOpacity={0.8}
      >
        <View style={styles.gridImageWrapper}>
          {/* <Image
            source={item.photos?.[0] || require("../../assets/image/photo.png")}
            style={styles.gridPhoto}
            contentFit="cover"
            transition={200}
          /> */}
        </View>
        <View style={styles.gridItemInfo}>
          <BoldText style={styles.gridItemName} numberOfLines={1}>
            {item.UserName || item.userName || "Unknown"}
          </BoldText>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
      </TouchableOpacity>
    ),
    [handleUserSelect]
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <BoldText size="lg" style={styles.headerText}>
          Favourites
        </BoldText>
        <TouchableOpacity
          style={styles.seeAllButton}
          onPress={openAllFavourites}
          activeOpacity={0.7}
        >
          <RegularText style={styles.seeAllText}>See all</RegularText>
        </TouchableOpacity>
      </View>

      {/* Horizontal List */}
      <FlatList<FavItem>
        data={favourites.slice(0, 6)}
        horizontal
        renderItem={renderFavouriteItem}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        contentContainerStyle={styles.listContainer}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: 14 }} />}
      />

      {/* All Favourites Modal */}
      <Modal
        visible={showAllModal}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeAllFavourites}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.backdropTouchable}
            activeOpacity={1}
            onPress={closeAllFavourites}
          />
          <Animated.View
            style={[
              styles.modalContainer,
              { transform: [{ translateY: modalSlideAnim }] },
            ]}
          >
            <View style={styles.modalHeader}>
              <BoldText style={styles.modalTitle}>All Favourites</BoldText>
              <TouchableOpacity
                onPress={closeAllFavourites}
                style={styles.closeButton}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={22} color="#666" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={favourites}
              renderItem={renderGridItem}
              keyExtractor={(item, index) =>
                item.id?.toString() || index.toString()
              }
              contentContainerStyle={styles.gridContainer}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={<View style={{ height: 20 }} />}
              initialNumToRender={10}
              maxToRenderPerBatch={5}
              windowSize={5}
            />
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

export default Favourite;

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 18,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "700",
  },
  seeAllButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: COLORS.brand + "10",
  },
  seeAllText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "600",
  },
  listContainer: {
    paddingHorizontal: 18,
    paddingVertical: 4,
  },
  favItemContainer: {
    alignItems: "center",
    gap: 8,
    width: 75,
  },
  imageWrapper: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.white,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  userName: {
    fontSize: 13,
    color: COLORS.gray,
    textAlign: "center",
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  backdropTouchable: {
    flex: 1,
  },
  modalContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.85,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "black",
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },
  gridContainer: {
    paddingHorizontal: 20,
  },
  gridItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 4,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f8fafc",
  },
  gridImageWrapper: {
    width: 50,
    height: 50,
  },
  gridPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  gridItemInfo: {
    flex: 1,
  },
  gridItemName: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray,
  },
});
