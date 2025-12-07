import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../component/common/text";
import { COLORS } from "../../../constant/color";
import { useProfile } from "./hook/useProfile";
import { ProfileCard } from "./component/profileCard";
import { PhotoSection } from "./component/photoSection";
import { EditProfileModal } from "./component/editProfileModal";
import { styles } from "./styles";

export default function Profile() {
  const hook = useProfile();

  return (
    <View style={styles.root}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ProfileCard
          user={hook.user}
          avatar={hook.userAvatar}
          uploading={hook.uploading}
          onEdit={() => hook.setEditing(true)}
          onLogout={hook.logout}
          onAvatarPress={hook.updateAvatar}
        />

        {/* About Section */}
        <View style={styles.contentCard}>
          <BoldText size="md" style={styles.sectionTitle}>
            About
          </BoldText>
          <RegularText size="sm" style={styles.bio}>
            {hook.user?.bio || "No bio added yet"}
          </RegularText>
        </View>

        {/* Basic Info Section */}
        <View style={styles.contentCard}>
          <BoldText size="md" style={styles.sectionTitle}>
            Basic Info
          </BoldText>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons
                name="person-circle-outline"
                size={25}
                color={COLORS.brand}
              />
              <RegularText size="sm">
                {hook.user?.gender || "Unknown"}
              </RegularText>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="flower-outline" size={25} color={COLORS.brand} />
              <RegularText size="sm">
                {hook.user?.status || "Single"}
              </RegularText>
            </View>
          </View>
        </View>

        {/* Interests Section */}
        <View style={styles.contentCard}>
          <BoldText size="md" style={styles.sectionTitle}>
            Interests
          </BoldText>
          <View style={styles.interestsContainer}>
            {hook.user?.interests?.length ? (
              hook.user.interests.map((interest, index) => (
                <View key={index} style={styles.interestTag}>
                  <RegularText size="sm">{interest}</RegularText>
                </View>
              ))
            ) : (
              <RegularText size="sm" style={{ color: "#666" }}>
                No interests added yet
              </RegularText>
            )}
          </View>
        </View>

        {/* Photos Section */}
        <PhotoSection
          photos={hook.photoList}
          selectedPhotoIndex={hook.photoIndex}
          onAddPhoto={hook.addPhoto}
          onPhotoPress={hook.setPhotoIndex}
          onCloseViewer={() => hook.setPhotoIndex(-1)}
          onDeletePhoto={hook.deletePhoto}
          onIndexChange={hook.setPhotoIndex}
        />

        {/* Upgrade Banner */}
        {!hook.user?.isPremium && (
          <TouchableOpacity style={styles.upgradeBanner}>
            <Ionicons name="diamond-outline" size={24} color={COLORS.brand} />
            <View style={styles.upgradeTextContainer}>
              <BoldText size="md">Unlock Premium Features</BoldText>
              <RegularText size="sm" style={styles.upgradeSubtext}>
                Enhance your experience with exclusive features
              </RegularText>
            </View>
            <View style={styles.upgradeArrow}>
              <Ionicons name="chevron-forward" size={24} color={COLORS.brand} />
            </View>
          </TouchableOpacity>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Edit Profile Modal */}
      <EditProfileModal
        visible={hook.editing}
        editForm={hook.formData}
        isLoading={hook.updateUser.isPending}
        onClose={() => hook.setEditing(false)}
        onFormChange={hook.setFormData}
        onInterestToggle={hook.toggleInterest}
        onSave={hook.saveChanges}
      />
    </View>
  );
}
