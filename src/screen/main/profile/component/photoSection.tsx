import React from "react";
import { View, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../../component/common/text";
import PhotoViewer from "../../../../component/common/photoViewer";
import { COLORS } from "../../../../constant/color";
import { styles } from "../styles";

interface PhotoSectionProps {
  photos: string[];
  selectedPhotoIndex: number;
  onAddPhoto: () => void;
  onPhotoPress: (index: number) => void;
  onCloseViewer: () => void;
  onDeletePhoto: (index: number) => void;
  onIndexChange: (index: number) => void;
}

export const PhotoSection: React.FC<PhotoSectionProps> = ({
  photos,
  selectedPhotoIndex,
  onAddPhoto,
  onPhotoPress,
  onCloseViewer,
  onDeletePhoto,
  onIndexChange,
}) => {
  return (
    <>
      <View style={styles.contentCard}>
        <View style={styles.photoHeader}>
          <BoldText size="md" style={styles.sectionTitle}>
            Photos
          </BoldText>
          <TouchableOpacity style={styles.addPhotoButton} onPress={onAddPhoto}>
            <Ionicons
              name="add-circle-outline"
              size={24}
              color={COLORS.brand}
            />
            <RegularText size="sm" style={styles.addPhotoText}>
              Add Photo
            </RegularText>
          </TouchableOpacity>
        </View>

        {photos.length === 0 ? (
          <View style={styles.emptyPhotosContainer}>
            <Ionicons
              name="images-outline"
              size={48}
              color={COLORS.brand}
              style={{ opacity: 0.5 }}
            />
            <RegularText size="sm" style={{ color: "#666", marginTop: 8 }}>
              No photos added yet
            </RegularText>
          </View>
        ) : (
          <View style={styles.photoGrid}>
            {photos.map((photo, index) => (
              <TouchableOpacity
                key={index}
                style={styles.photoContainer}
                onPress={() => onPhotoPress(index)}
              >
                {/* <Image source={{ uri: photo }} style={styles.galleryPhoto} /> */}
                {index === 0 && (
                  <View style={styles.mainPhotoTag}>
                    <RegularText size="sm" color="white">
                      Main
                    </RegularText>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Photo Viewer Modal */}
      <PhotoViewer
        visible={selectedPhotoIndex !== -1}
        photos={photos}
        initialIndex={selectedPhotoIndex >= 0 ? selectedPhotoIndex : 0}
        currentIndex={selectedPhotoIndex >= 0 ? selectedPhotoIndex : 0}
        onClose={onCloseViewer}
        onDelete={onDeletePhoto}
        onIndexChange={onIndexChange}
      />
    </>
  );
};
