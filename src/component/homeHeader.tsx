import React, { useState, useRef, useCallback } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal,
  TextInput,
  FlatList,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { RegularText, BoldText } from "./common/text";
import { Image } from "expo-image";
import { COLORS } from "../constant/color";
import { Ionicons } from "@expo/vector-icons";
import { useUserData } from "../store/useData.store";
import { useUser } from "../api/hook/useUser";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const { width, height } = Dimensions.get("window");

interface SearchResult {
  id: string;
  name: string;
  age?: number;
  location?: string;
  avatar?: string;
  isOnline?: boolean;
  // Add other fields that might be needed for the Details screen
  bio?: string;
  gender?: string;
  interests?: string[];
  photos?: string[];
  status?: string;
  userName?: string;
}

interface HomeHeaderProps {
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  notificationCount?: number;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  onNotificationPress,
  onProfilePress,
  notificationCount = 0,
}) => {
  const userData = useUserData();
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { useAllUsers } = useUser();

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { data: allUsersResponse, isLoading: isLoadingUsers } = useAllUsers(
    userData?.id || ""
  );

  // Extract users from the response
  const allUsers = allUsersResponse?.data || [];

  // Animation values
  const searchModalAnim = useRef(new Animated.Value(height)).current;

  // Transform API data to SearchResult format
  const transformUserToSearchResult = useCallback((user: any): SearchResult => {
    return {
      id: user._id,
      name: user.userName || "Unknown User",
      age: user.age || undefined,
      location: user.location || undefined,
      avatar: user.avatar || user.photos?.[0] || undefined,
      isOnline: user.status === "online" || false,
      // Include all the original user data for the Details screen
      bio: user.bio,
      gender: user.gender,
      interests: user.interests,
      photos: user.photos,
      status: user.status,
      userName: user.userName,
    };
  }, []);

  // Search function
  React.useEffect(() => {
    if (searchQuery.trim() && allUsers.length > 0) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const filtered = allUsers
          .filter((user) => {
            const searchLower = searchQuery.toLowerCase();
            const userNameMatch = user.userName
              ?.toLowerCase()
              .includes(searchLower);
            const locationMatch = user.location
              ?.toLowerCase()
              .includes(searchLower);
            const bioMatch = user.bio?.toLowerCase().includes(searchLower);

            return userNameMatch || locationMatch || bioMatch;
          })
          .map(transformUserToSearchResult);

        setSearchResults(filtered);
        setIsSearching(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, allUsers, transformUserToSearchResult]);

  const handleSearchPress = () => {
    setShowSearch(true);
    Animated.timing(searchModalAnim, {
      toValue: 0,
      useNativeDriver: true,
      duration: 300,
    }).start();
  };

  const closeSearch = () => {
    Keyboard.dismiss();
    Animated.timing(searchModalAnim, {
      toValue: height,
      useNativeDriver: true,
      duration: 250,
    }).start(() => {
      setShowSearch(false);
      setSearchQuery("");
      setSearchResults([]);
    });
  };

  // In the handleUserSelect function, update the params to match what Details expects
  const handleUserSelect = (user: SearchResult) => {
    closeSearch();

    // Navigate to Details screen with the selected user data
    setTimeout(() => {
      navigation.navigate("StackNavigation", {
        screen: "Details",
        params: {
          item: {
            id: user.id,
            name: user.name,
            // The Details screen expects photos array and avatar separately
            photos: user.photos || [user.avatar].filter(Boolean),
            avatar: user.avatar,
            // Pass other data needed for the Details screen
            bio: user.bio,
            age: user.age,
            location: user.location,
            status: user.status,
            interests: user.interests || [],
          },
        },
      });
    }, 300);
  };

  const userName = userData?.userName || "John Doe";
  const userAvatar =
    userData?.avatar || require("../../assets/image/photo2.png");

  // Render search results
  const renderSearchResult = ({ item }: { item: SearchResult }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => handleUserSelect(item)}
      activeOpacity={0.8}
    >
      {/* <Image
        source={
          item.avatar
            ? { uri: item.avatar }
            : require("../../assets/image/photo.png")
        }
        style={styles.resultImage}
        contentFit="cover"
      /> */}

      <View style={styles.resultInfo}>
        <BoldText style={styles.resultName}>{item.name}</BoldText>
        <RegularText style={styles.resultDetails}>
          {item.age && `${item.age} • `}
          {item.location}
        </RegularText>
      </View>

      {item.isOnline && <View style={styles.onlineIndicator} />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Top row - Profile and Notifications */}
      <View style={styles.topRow}>
        <View style={styles.profileSection}>
          <TouchableOpacity onPress={onProfilePress} activeOpacity={0.8}>
            {/* <Image
              source={
                typeof userAvatar === "string"
                  ? { uri: userAvatar }
                  : userAvatar
              }
              style={styles.profileImage}
              contentFit="cover"
            /> */}
          </TouchableOpacity>

          {/* Greeting */}
          <View style={styles.greetingSection}>
            <BoldText style={styles.greeting}>Hello, {userName}!</BoldText>
            <RegularText style={styles.subgreeting}>
              What are you looking for today?
            </RegularText>
          </View>
        </View>

        {/* Notification Button */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onNotificationPress}
          activeOpacity={0.8}
        >
          <Ionicons name="notifications-outline" size={22} color="#333" />
          {notificationCount > 0 && (
            <View style={styles.notificationBadge}>
              <RegularText style={styles.badgeText}>
                {notificationCount > 9 ? "9+" : notificationCount}
              </RegularText>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={handleSearchPress}
        activeOpacity={0.8}
      >
        <Ionicons name="search-outline" size={20} color="#666" />
        <RegularText style={styles.searchPlaceholder}>
          Search people...
        </RegularText>
      </TouchableOpacity>

      {/* Bottom demarcation line */}
      <View style={styles.bottomLine} />

      {/* Search Modal */}
      <Modal
        visible={showSearch}
        transparent
        animationType="none"
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.searchModal,
              { transform: [{ translateY: searchModalAnim }] },
            ]}
          >
            {/* Search Input */}
            <View style={styles.searchHeader}>
              <View style={styles.searchInputContainer}>
                <Ionicons name="search-outline" size={20} color="#666" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search people..."
                  placeholderTextColor="#999"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                />
                <TouchableOpacity onPress={closeSearch}>
                  <Ionicons name="close" size={20} color="#666" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Results */}
            <View style={styles.resultsContainer}>
              {isLoadingUsers ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color={COLORS.brand} />
                  <RegularText style={styles.loadingText}>
                    Loading users...
                  </RegularText>
                </View>
              ) : isSearching ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color={COLORS.brand} />
                  <RegularText style={styles.loadingText}>
                    Searching...
                  </RegularText>
                </View>
              ) : searchResults.length > 0 ? (
                <FlatList
                  data={searchResults}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  renderItem={renderSearchResult}
                />
              ) : searchQuery.trim() ? (
                <View style={styles.noResults}>
                  <Ionicons name="search-outline" size={48} color="#ddd" />
                  <BoldText style={styles.noResultsTitle}>
                    No results found
                  </BoldText>
                  <RegularText style={styles.noResultsText}>
                    Try searching with different keywords
                  </RegularText>
                </View>
              ) : (
                <View style={styles.noResults}>
                  <Ionicons name="search-outline" size={48} color="#ddd" />
                  <BoldText style={styles.noResultsTitle}>
                    Search for people
                  </BoldText>
                  <RegularText style={styles.noResultsText}>
                    Type a name, location, or bio to find users
                  </RegularText>
                </View>
              )}
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8fafc",
    marginTop: -20,
    borderRadius: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  subgreeting: {
    fontSize: 12,
    color: "#666",
    fontWeight: "400",
  },
  iconButton: {
    position: "relative",
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  notificationBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: COLORS.brand,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#ffffff",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  searchPlaceholder: {
    fontSize: 16,
    color: "#666",
    flex: 1,
  },
  bottomLine: {
    height: 1,
    backgroundColor: "#e9ecef",
    marginHorizontal: -20,
    marginTop: 10,
    marginBottom: -5,
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  searchModal: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  searchHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f3f4",
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  resultsContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  resultItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f8f9fa",
  },
  resultImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  resultDetails: {
    fontSize: 14,
    color: "#666",
  },
  onlineIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10b981",
  },
  noResults: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    gap: 12,
  },
  noResultsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  noResultsText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});

export default HomeHeader;
