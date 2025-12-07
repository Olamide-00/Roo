import React, { useState } from "react";
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { RegularText, BoldText } from "../../../component/common/text";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./style";
import { useUserData } from "../../../store/useData.store";
import { COLORS } from "../../../constant/color";
import { useUser } from "../../../api/hook/useUser";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function Detail() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { item } = route.params || {};

  const [isFavorite, setIsFavorite] = useState(item?.isFavourite || false);
  const userData = useUserData();

  const safeItem = {
    id: item?.id || "",
    name: item?.name || item?.userName || "Unknown User",
    avatar: item?.avatar || require("../../../../assets/image/photo.png"),
    photos: item?.photos ||
      [item?.avatar].filter(Boolean) || [
        require("../../../../assets/image/photo.png"),
      ],
    bio: item?.bio || "No bio available",
    age: item?.age || 0,
    location: item?.location || "Location not specified",
    status: item?.status || "Single",
    interests: item?.interests || [],
    isFavourite: item?.isFavourite || false,
  };

  const { useAddFav, useRemoveFav } = useUser();
  const { mutate: addFavorite } = useAddFav();
  const { mutate: removeFavorite } = useRemoveFav();

  const handleFavorite = () => {
    if (isFavorite) {
      // Remove from favorites
      removeFavorite(safeItem.id, {
        onSuccess: () => {
          setIsFavorite(false);
          console.log("Successfully removed from favorites");
        },
        onError: (error) => {
          console.error("Error removing favorite:", error);
          // Revert UI state on error
          setIsFavorite(true);
        },
      });
    } else {
      // Add to favorites
      addFavorite(safeItem.id, {
        onSuccess: () => {
          setIsFavorite(true);
          console.log("Successfully added to favorites");
        },
        onError: (error) => {
          console.error("Error adding favorite:", error);
          // Revert UI state on error
          setIsFavorite(false);
        },
      });
    }
  };

  const handleChat = () => {
    if (!userData?.id || !safeItem.id) {
      console.warn("Missing user IDs for thread");
      return;
    }

    // Generate a consistent threadId for the two users
    const threadId = [userData.id, safeItem.id].sort().join("_");

    navigation.navigate("StackNavigation", {
      screen: "ChatScreen",
      params: {
        threadId,
        name: safeItem.name,
        avatar: safeItem.avatar,
        userId2: safeItem.id,
      },
    });
  };

  const handleVoiceCall = () => {
    console.log("Voice call initiated");
  };

  const handleVideoCall = () => {
    console.log("Video call initiated");
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          {/* <Image
            source={
              typeof safeItem.photos[0] === "string"
                ? { uri: safeItem.photos[0] }
                : safeItem.photos[0]
            }
            style={styles.coverImage}
          /> */}
          <View style={styles.profileOverlay}>
            {/* <Image
              source={
                typeof safeItem.avatar === "string"
                  ? { uri: safeItem.avatar }
                  : safeItem.avatar
              }
              style={styles.avatar}
            /> */}
            <View style={styles.profileInfo}>
              <BoldText style={styles.name}>{safeItem.name}</BoldText>
              <BoldText style={styles.username}>{safeItem.status}</BoldText>
              <View style={styles.locationContainer}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={COLORS.brand}
                />
                <RegularText style={styles.location}>
                  {safeItem.location}
                </RegularText>
              </View>
            </View>
          </View>
        </View>

        {/* Bio Section */}
        <View style={styles.section}>
          <BoldText style={styles.sectionTitle}>About</BoldText>
          <RegularText style={styles.bioText}>{safeItem.bio}</RegularText>

          <View style={styles.interestsContainer}>
            {safeItem.interests.map((interest: string, index: number) => (
              <View key={index} style={styles.interestTag}>
                <RegularText style={styles.interestText}>
                  {interest}
                </RegularText>
              </View>
            ))}
            {safeItem.interests.length === 0 && (
              <RegularText>No interests listed</RegularText>
            )}
          </View>
        </View>

        {/* Photos Section */}
        <View style={styles.section}>
          <BoldText style={styles.sectionTitle}>Recent Photos</BoldText>
          <View style={styles.photosGrid}>
            {/* {safeItem.photos.map((photo: string, index: number) => (
              <Image
                key={index}
                source={typeof photo === "string" ? { uri: photo } : photo}
                style={styles.photo}
              />
            ))} */}
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionBar}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: "rgba(255,71,87,0.5)" },
          ]}
          onPress={handleFavorite}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? "#ff4757" : "#333"}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: "rgba(52,152,219,0.5)" },
          ]}
          onPress={handleChat}
        >
          <Ionicons name="chatbubble-outline" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: "rgba(46,204,113,0.5)" },
          ]}
          onPress={handleVoiceCall}
        >
          <Ionicons name="call-outline" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: "rgba(231, 53, 8, 0.5)" },
          ]}
          onPress={handleVideoCall}
        >
          <Ionicons name="videocam-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
