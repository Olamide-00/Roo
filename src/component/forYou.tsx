import React, { useState, useMemo, useRef } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { BoldText, RegularText } from "./common/text";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constant/color";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUser } from "../api/hook/useUser";
import { useUserData } from "../store/useData.store";
import FilterModal from "./filterModal";
import ForYouSkeleton from "./loadingState/forYou";

const { width, height } = Dimensions.get("window");
const COLUMN_WIDTH = (width - 48) / 2;

interface ForYouUser {
  id: string;
  name: string;
  age: number;
  location: string;
  photo: any;
  liked?: boolean;
  avatar?: string;
  photos?: string[];
  interests?: string[];
  status?: string;
  joinedDate?: Date;
}

interface FilterState {
  ageRange: [number, number];
  sortBy: "newest" | "popular";
}

const ForYou = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Get user data first
  const userData = useUserData();

  // Then get hooks from useUser
  const { useAllUsers, useAddFav, useRemoveFav } = useUser();

  // Use the hooks
  const { data: usersData, isLoading, error } = useAllUsers(userData?.id || "");
  const addFavMutation = useAddFav();
  const removeFavMutation = useRemoveFav();

  const [likedUsers, setLikedUsers] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [filters, setFilters] = useState<FilterState>({
    ageRange: [18, 50],
    sortBy: "newest",
  });
  const [hasUserAppliedFilters, setHasUserAppliedFilters] = useState(false);

  // Animation values
  const slideAnim = useRef(new Animated.Value(height)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const filterButtonRotation = useRef(new Animated.Value(0)).current;

  // Quick filter buttons
  const quickFilters = [
    { id: "all", label: "All", icon: "apps-outline" },
    { id: "young", label: "Young", icon: "person-outline" },
    { id: "popular", label: "Popular", icon: "trending-up-outline" },
  ];

  const toggleLike = (userId: string) => {
    const isCurrentlyLiked = likedUsers.has(userId);

    if (isCurrentlyLiked) {
      // Remove from favorites
      removeFavMutation.mutate(userId);
      setLikedUsers((prev) => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
    } else {
      // Add to favorites
      addFavMutation.mutate(userId);
      setLikedUsers((prev) => {
        const newSet = new Set(prev);
        newSet.add(userId);
        return newSet;
      });
    }
  };

  const handlePress = (user: ForYouUser) => {
    navigation.navigate("StackNavigation", {
      screen: "Details",
      params: {
        item: {
          id: user.id,
          name: user.name,
          age: user.age,
          location: user.location,
          photos: user.photos,
          avatar: user?.avatar,
          interests: user.interests,
          status: user?.status,
          joinedDate: user.joinedDate,
        },
      },
    });
  };

  const openFilterModal = () => {
    setShowFilters(true);
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(filterButtonRotation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeFilterModal = () => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: height,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(filterButtonRotation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setShowFilters(false));
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setHasUserAppliedFilters(true);
  };

  const handleQuickFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    if (filterId !== "all") {
      setHasUserAppliedFilters(true);
    }
  };

  const handleResetAll = () => {
    setFilters({
      ageRange: [18, 50],
      sortBy: "newest",
    });
    setActiveFilter("all");
    setHasUserAppliedFilters(false);
  };

  const shuffleCopy = <T,>(arr: T[]) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Filter logic - only apply filters when user has actively used them
  const filteredUsers = useMemo(() => {
    if (!usersData?.data) return [];

    let mappedUsers: ForYouUser[] = usersData.data.map((user) => ({
      id: user._id || user.id, // Use _id from your API or fallback to id
      name: user.userName,
      age: user?.age ?? Math.floor(Math.random() * 17) + 18,
      location: user.location || "Unknown Location",
      photo: user.avatar
        ? { uri: user.avatar }
        : require("../../assets/image/photo1.png"),
      avatar: user.avatar || "",
      photos: user.photos || [],
      interests: user.interests?.slice(0, Math.floor(Math.random() * 3) + 1),
      joinedDate: new Date(
        Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000
      ),
    }));

    // If user hasn't applied any filters, return all data as-is
    if (!hasUserAppliedFilters && activeFilter === "all") {
      return mappedUsers;
    }

    // Apply quick filters
    if (activeFilter === "young") {
      mappedUsers = mappedUsers.filter((u) => u.age <= 25);
    } else if (activeFilter === "popular") {
      mappedUsers = shuffleCopy(mappedUsers);
    }

    // Apply advanced filters only if user has used the filter modal
    if (hasUserAppliedFilters) {
      // Apply age range filter
      mappedUsers = mappedUsers.filter(
        (u) => u.age >= filters.ageRange[0] && u.age <= filters.ageRange[1]
      );

      // Apply sorting
      switch (filters.sortBy) {
        case "newest":
          return [...mappedUsers].sort(
            (a, b) =>
              (b.joinedDate?.getTime() || 0) - (a.joinedDate?.getTime() || 0)
          );
        case "popular":
          return shuffleCopy(mappedUsers);
        default:
          return mappedUsers;
      }
    }

    return mappedUsers;
  }, [usersData, activeFilter, filters, hasUserAppliedFilters]);

  const renderQuickFilter = (filter: (typeof quickFilters)[0]) => (
    <TouchableOpacity
      key={filter.id}
      style={[
        styles.quickFilterButton,
        activeFilter === filter.id && styles.quickFilterButtonActive,
      ]}
      onPress={() => handleQuickFilterChange(filter.id)}
    >
      <Ionicons
        name={filter.icon as any}
        size={16}
        color={activeFilter === filter.id ? COLORS.white : COLORS.brand}
      />
      <RegularText
        style={[
          styles.quickFilterText,
          activeFilter === filter.id && styles.quickFilterTextActive,
        ]}
      >
        {filter.label}
      </RegularText>
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: ForYouUser; index: number }) => (
    <Animated.View
      style={[
        styles.card,
        {
          transform: [
            {
              scale: new Animated.Value(0.95).interpolate({
                inputRange: [0, 1],
                outputRange: [0.95, 1],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.95}
        onPress={() => handlePress(item)}
        style={styles.cardTouchable}
      >
        <View style={styles.imageContainer}>
          {/* <Image source={item.photo} style={styles.photo} contentFit="cover" /> */}

          {/* Gradient overlays for depth */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.3)", "rgba(0,0,0,0.7)"]}
            style={styles.gradientOverlay}
            locations={[0, 0.6, 1]}
          />

          {/* Top gradient for better contrast */}
          <LinearGradient
            colors={["rgba(0,0,0,0.2)", "transparent"]}
            style={styles.topGradient}
          />

          {/* Like button with glass morphism */}
          <TouchableOpacity
            style={[styles.likeButton]}
            onPress={() => toggleLike(item.id)}
            activeOpacity={0.8}
          >
            <BlurView intensity={20} style={styles.blurButton}>
              <Ionicons
                name={likedUsers.has(item.id) ? "heart" : "heart-outline"}
                size={20}
                color={likedUsers.has(item.id) ? "#ff4757" : COLORS.white}
              />
            </BlurView>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.nameContainer}>
            <View style={styles.nameRow}>
              <BoldText style={styles.name} numberOfLines={1}>
                {item.name}
              </BoldText>
              <RegularText style={styles.age}>{item.age}</RegularText>
            </View>
          </View>

          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={14} color="#999" />
            <RegularText style={styles.location} numberOfLines={1}>
              {item.location}
            </RegularText>
          </View>

          {/* Interest tags */}
          {item.interests && item.interests.length > 0 && (
            <View style={styles.interestsContainer}>
              {item.interests.slice(0, 2).map((interest, i) => (
                <View key={i} style={styles.interestTag}>
                  <RegularText style={styles.interestText}>
                    {interest}
                  </RegularText>
                </View>
              ))}
              {item.interests.length > 2 && (
                <View style={styles.interestTag}>
                  <RegularText style={styles.interestText}>
                    +{item.interests.length - 2}
                  </RegularText>
                </View>
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  // if (isLoading) {
  //   return (
  //     <View style={styles.container}>
  //       <View style={styles.header}>
  //         <BoldText style={styles.headerTitle}>For You</BoldText>
  //       </View>
  //       <View style={styles.loadingContainer}>
  //         <View style={styles.loadingSpinner} />
  //         <RegularText style={styles.loadingText}>
  //           Discovering amazing people...
  //         </RegularText>
  //       </View>
  //     </View>
  //   );
  // }

  if (isLoading) {
    return <ForYouSkeleton />;
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <BoldText style={styles.headerTitle}>For You</BoldText>
        </View>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#ff4757" />
          <BoldText style={styles.errorTitle}>
            Oops! Something went wrong
          </BoldText>
          <RegularText style={styles.errorText}>
            We couldn't load profiles right now. Please try again.
          </RegularText>
        </View>
      </View>
    );
  }

  const rotateInterpolation = filterButtonRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <BoldText style={styles.headerTitle}>For You</BoldText>
          <RegularText style={styles.headerSubtitle}>
            {filteredUsers.length} people found
          </RegularText>
        </View>

        <Animated.View style={{ transform: [{ rotate: rotateInterpolation }] }}>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={openFilterModal}
          >
            <LinearGradient
              colors={[COLORS.brand, "#7c4dff"]}
              style={styles.filterButtonGradient}
            >
              <Ionicons name="options-outline" size={20} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Quick Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.quickFiltersContainer}
        contentContainerStyle={styles.quickFiltersContent}
      >
        {quickFilters.map(renderQuickFilter)}
      </ScrollView>

      {/* User Grid */}
      <FlatList
        data={filteredUsers}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={64} color="#ddd" />
            <BoldText style={styles.emptyTitle}>No matches found</BoldText>
            <RegularText style={styles.emptyText}>
              Try adjusting your filters or check back later for new profiles!
            </RegularText>
          </View>
        }
      />

      <FilterModal
        visible={showFilters}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClose={closeFilterModal}
        slideAnim={slideAnim}
        backdropOpacity={backdropOpacity}
        onResetAll={handleResetAll}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 16,
    borderRadius: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1a1a1a",
    letterSpacing: -0.5,
    marginTop: -6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  filterButton: {
    borderRadius: 16,
    shadowColor: COLORS.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  filterButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quickFiltersContainer: {
    marginBottom: 5,
    paddingLeft: 16,
  },
  quickFiltersContent: {
    paddingRight: 16,
    gap: 20,
    marginBottom: 11,
  },
  quickFilterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 28,
    height: 32,
    backgroundColor: COLORS.white,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 4,
  },
  quickFilterButtonActive: {
    backgroundColor: COLORS.brand,
    borderColor: COLORS.brand,
    shadowColor: COLORS.brand,
    shadowOpacity: 0.3,
  },
  quickFilterText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.brand,
  },
  quickFilterTextActive: {
    color: COLORS.white,
  },
  listContainer: {
    paddingBottom: 20,
    paddingHorizontal: 4,
  },
  columnWrapper: {
    justifyContent: "space-between",
    gap: 8.5,
  },
  card: {
    width: COLUMN_WIDTH,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
    marginBottom: 20,
    height: 300,
    marginTop: 10,
  },
  cardTouchable: {
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: "65%",
    backgroundColor: "#f0f0f0",
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  likeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    borderRadius: 22,
    overflow: "hidden",
  },
  blurButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
  },
  infoContainer: {
    padding: 16,
    paddingBottom: 18,
    flex: 1,
    justifyContent: "space-between",
  },
  nameContainer: {
    marginBottom: 8,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 18,
    color: "#1a1a1a",
    fontWeight: "700",
    flex: 1,
    letterSpacing: -0.3,
  },
  age: {
    fontSize: 16,
    color: "#666",
    fontWeight: "600",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 8,
  },
  location: {
    fontSize: 13,
    color: "#888",
    flex: 1,
  },
  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  interestTag: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  interestText: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "500",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  loadingSpinner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#e2e8f0",
    borderTopColor: COLORS.brand,
  },
  loadingText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 32,
  },
  errorTitle: {
    fontSize: 20,
    color: "#333",
    textAlign: "center",
  },
  errorText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
    lineHeight: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 32,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 20,
    color: "#333",
    fontWeight: "700",
    marginBottom: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
    lineHeight: 24,
  },
});

export default ForYou;
