import React from "react";
import {
  View,
  Modal,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  FlatList,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constant/color";
import { RegularText } from "./text";

const { width, height } = Dimensions.get("window");

interface PhotoViewerProps {
  visible: boolean;
  photos: string[];
  initialIndex: number;
  onClose: () => void;
  onDelete?: (index: number) => void;
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
}

export default function PhotoViewer({
  visible,
  photos,
  initialIndex,
  onClose,
  onDelete,
  currentIndex = 0,
  onIndexChange,
}: PhotoViewerProps) {
  const flatListRef = React.useRef<FlatList>(null);
  const [imageErrors, setImageErrors] = React.useState<Set<number>>(new Set());

  // Validate and sanitize props - always call hooks
  const validPhotos = React.useMemo(() => {
    return photos.filter(
      (photo) => photo && typeof photo === "string" && photo.trim() !== ""
    );
  }, [photos]);

  const safeInitialIndex = React.useMemo(() => {
    if (validPhotos.length === 0 || initialIndex < 0) return 0;
    return Math.max(0, Math.min(initialIndex, validPhotos.length - 1));
  }, [initialIndex, validPhotos.length]);

  const safeCurrentIndex = React.useMemo(() => {
    if (validPhotos.length === 0 || currentIndex < 0) return 0;
    return Math.max(0, Math.min(currentIndex, validPhotos.length - 1));
  }, [currentIndex, validPhotos.length]);

  const handleViewableItemsChanged = React.useCallback(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0 && onIndexChange) {
        const newIndex = viewableItems[0].index;
        if (
          typeof newIndex === "number" &&
          newIndex >= 0 &&
          newIndex < validPhotos.length
        ) {
          onIndexChange(newIndex);
        }
      }
    },
    [onIndexChange, validPhotos.length]
  );

  const handleImageError = React.useCallback((index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  }, []);

  const getItemLayout = React.useCallback(
    (_: any, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    []
  );

  const viewabilityConfig = React.useMemo(
    () => ({
      itemVisiblePercentThreshold: 50,
    }),
    []
  );

  const handleDelete = React.useCallback(() => {
    if (onDelete && validPhotos.length > 0) {
      onDelete(safeCurrentIndex);
    }
  }, [onDelete, safeCurrentIndex, validPhotos.length]);

  const renderItem = React.useCallback(
    ({ item, index }: { item: string; index: number }) => {
      const hasError = imageErrors.has(index);

      return (
        <View style={styles.imageContainer}>
          {hasError ? (
            <View style={styles.errorContainer}>
              <Ionicons name="image-outline" size={48} color="#666" />
              <Text style={styles.errorText}>Failed to load image</Text>
            </View>
          ) : // <Image
          //   source={{ uri: item }}
          //   style={styles.image}
          //   onError={() => handleImageError(index)}
          //   onLoad={() => {
          //     // Remove from error set if image loads successfully
          //     setImageErrors((prev) => {
          //       const newSet = new Set(prev);
          //       newSet.delete(index);
          //       return newSet;
          //     });
          //   }}
          //   resizeMode="contain"
          // />
          null}
        </View>
      );
    },
    [imageErrors, handleImageError]
  );

  // Effect for scrolling - always call hooks
  React.useEffect(() => {
    if (visible && flatListRef.current && validPhotos.length > 0) {
      // Use setTimeout to ensure the FlatList is fully rendered
      const timer = setTimeout(() => {
        try {
          flatListRef.current?.scrollToIndex({
            index: safeInitialIndex,
            animated: false,
          });
        } catch (error) {
          console.warn("PhotoViewer: Failed to scroll to index:", error);
          // Fallback: scroll to offset
          try {
            flatListRef.current?.scrollToOffset({
              offset: safeInitialIndex * width,
              animated: false,
            });
          } catch (offsetError) {
            console.warn(
              "PhotoViewer: Failed to scroll to offset:",
              offsetError
            );
          }
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [visible, safeInitialIndex, validPhotos.length]);

  // Don't render if not visible
  if (!visible) {
    return null;
  }

  // Show empty state if no valid photos
  if (validPhotos.length === 0) {
    return (
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
          <View style={styles.emptyStateContainer}>
            <Ionicons name="images-outline" size={64} color="#666" />
            <Text style={styles.emptyStateText}>No photos to display</Text>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
          {onDelete && (
            <TouchableOpacity
              onPress={handleDelete}
              style={styles.deleteButton}
            >
              <Ionicons name="trash-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          ref={flatListRef}
          data={validPhotos}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={safeInitialIndex}
          onViewableItemsChanged={handleViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          getItemLayout={getItemLayout}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          onScrollToIndexFailed={(info) => {
            console.warn("PhotoViewer: Scroll to index failed:", info);
            // Fallback to scroll to offset
            setTimeout(() => {
              flatListRef.current?.scrollToOffset({
                offset: info.index * width,
                animated: false,
              });
            }, 100);
          }}
        />

        <View style={styles.footer}>
          <RegularText size="sm" color="white">
            {safeCurrentIndex + 1} / {validPhotos.length}
          </RegularText>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 45, 85, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width,
    height,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: 20,
  },
  errorContainer: {
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  errorText: {
    color: "#666",
    marginTop: 8,
    fontSize: 14,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    alignItems: "center",
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyStateText: {
    color: "#666",
    marginTop: 16,
    fontSize: 16,
  },
});
