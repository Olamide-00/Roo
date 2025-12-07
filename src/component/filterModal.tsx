import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
  ScrollView,
} from "react-native";
import { rGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { BoldText, RegularText } from "./common/text";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constant/color";

const { height } = Dimensions.get("window");

interface FilterState {
  ageRange: [number, number];
  sortBy: "newest" | "popular";
}

interface FilterModalProps {
  visible: boolean;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClose: () => void;
  slideAnim: Animated.Value;
  backdropOpacity: Animated.Value;
  onResetAll: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  filters,
  onFiltersChange,
  onClose,
  slideAnim,
  backdropOpacity,
  onResetAll,
}) => {
  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  const resetFilters = () => {
    // Reset everything and close modal
    onResetAll();
    onClose();
  };

  const ageRangeOptions = [
    { label: "18-25 years", range: [18, 25] as [number, number] },
    { label: "26-30 years", range: [26, 30] as [number, number] },
    { label: "31-35 years", range: [31, 35] as [number, number] },
    { label: "36-45 years", range: [36, 45] as [number, number] },
    { label: "46-50 years", range: [46, 50] as [number, number] },
  ];

  const sortOptions = [
    { key: "newest", label: "Newest First", icon: "time-outline" },
    { key: "popular", label: "Popular", icon: "trending-up-outline" },
  ] as const;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
    >
      <View style={styles.modalContainer}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            onPress={onClose}
            activeOpacity={1}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.filterModal,
            {
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.modalHandle} />

          <BlurView intensity={100} style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <BoldText style={styles.modalTitle}>Filters</BoldText>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.filterContent}
            >
              {/* Age Range */}
              <View style={styles.filterSection}>
                <BoldText style={styles.filterLabel}>Age Range</BoldText>
                <View style={styles.optionsContainer}>
                  {ageRangeOptions.map((option, index) => {
                    const active =
                      filters.ageRange[0] === option.range[0] &&
                      filters.ageRange[1] === option.range[1];
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.optionButton,
                          active && styles.optionButtonActive,
                        ]}
                        onPress={() =>
                          updateFilters({ ageRange: option.range })
                        }
                      >
                        <RegularText
                          style={[
                            styles.optionText,
                            active && styles.optionTextActive,
                          ]}
                        >
                          {option.label}
                        </RegularText>
                        {active && (
                          <Ionicons
                            name="checkmark"
                            size={20}
                            color={COLORS.brand}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Sort Options */}
              <View style={styles.filterSection}>
                <BoldText style={styles.filterLabel}>Sort By</BoldText>
                <View style={styles.optionsContainer}>
                  {sortOptions.map((option) => {
                    const active = filters.sortBy === option.key;
                    return (
                      <TouchableOpacity
                        key={option.key}
                        style={[
                          styles.optionButton,
                          active && styles.optionButtonActive,
                        ]}
                        onPress={() => updateFilters({ sortBy: option.key })}
                      >
                        <View style={styles.optionLeft}>
                          <Ionicons
                            name={option.icon as any}
                            size={18}
                            color={active ? COLORS.brand : "#666"}
                          />
                          <RegularText
                            style={[
                              styles.optionText,
                              active && styles.optionTextActive,
                            ]}
                          >
                            {option.label}
                          </RegularText>
                        </View>
                        {active && (
                          <Ionicons
                            name="checkmark"
                            size={20}
                            color={COLORS.brand}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetFilters}
              >
                <RegularText style={styles.resetButtonText}>
                  Reset All
                </RegularText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.applyButton} onPress={onClose}>
                <LinearGradient
                  colors={[COLORS.brand, "#7c4dff"]}
                  style={styles.applyButtonGradient}
                >
                  <BoldText style={styles.applyButtonText}>
                    Apply Filters
                  </BoldText>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </BlurView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  filterModal: {
    height: height * 0.75,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  modalContent: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },
  filterContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  filterSection: {
    marginBottom: 32,
  },
  filterLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 8,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  optionButtonActive: {
    backgroundColor: "#ede7ff",
    borderColor: COLORS.brand,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  optionText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  optionTextActive: {
    color: COLORS.brand,
    fontWeight: "600",
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    gap: 12,
  },
  resetButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  resetButtonText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "600",
  },
  applyButton: {
    flex: 2,
    borderRadius: 16,
    overflow: "hidden",
  },
  applyButtonGradient: {
    paddingVertical: 16,
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: "600",
  },
});

export default FilterModal;
