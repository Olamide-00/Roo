import React from "react";
import { View, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../../component/common/text";
import Button from "../../../../component/common/button";
import { COLORS } from "../../../../constant/color";
import { styles } from "../styles";

interface ProfileCardProps {
  user: any;
  avatar: string;
  uploading: boolean;
  onEdit: () => void;
  onLogout: () => void;
  onAvatarPress: () => void;
}

export function ProfileCard({
  user,
  avatar,
  uploading,
  onEdit,
  onLogout,
  onAvatarPress,
}: ProfileCardProps) {
  return (
    <>
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          {user?.isPremium && (
            <View style={styles.premiumBadge}>
              <Ionicons name="diamond" size={14} color="#000" />
              <RegularText size="sm" color="black" style={styles.premiumText}>
                Premium
              </RegularText>
            </View>
          )}
        </View>
      </View>

      <View style={styles.profileCard}>
        <TouchableOpacity
          style={styles.profileImageContainer}
          onPress={onAvatarPress}
          disabled={uploading}
        >
          {/* <Image
            source={
              avatar
                ? { uri: avatar }
                : require("../../../../../assets/image/photo.png")
            }
            style={[styles.profileImage, uploading && { opacity: 0.5 }]}
          /> */}
          <Ionicons
            name="log-out-outline"
            size={28}
            color="black"
            style={styles.logoutIcon}
            onPress={onLogout}
          />
          <Button
            func={() => {}}
            label="MeetUp"
            style={styles.meetUp}
            width={90}
          />
          <View style={styles.cameraOverlay}>
            {uploading ? (
              <ActivityIndicator size="small" color={COLORS.text} />
            ) : (
              <Ionicons name="camera" size={20} color={COLORS.gray} />
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.nameContainer}>
          <BoldText size="lg">
            {user?.userName || "User"}, {user?.age || "N/A"}
          </BoldText>
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color={COLORS.brand} />
            <RegularText size="sm" style={styles.locationText}>
              {user?.location || "Unknown"}
            </RegularText>
          </View>
        </View>
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Ionicons name="create-outline" size={20} color="#FFFFFF" />
          <RegularText size="sm" color="white" style={{ marginLeft: 8 }}>
            Edit Profile
          </RegularText>
        </TouchableOpacity>
      </View>
    </>
  );
}
