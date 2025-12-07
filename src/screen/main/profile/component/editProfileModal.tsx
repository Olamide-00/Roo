import React, { useState } from "react";
import {
  Modal,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BoldText, RegularText } from "../../../../component/common/text";
import Button from "../../../../component/common/button";
import { COLORS } from "../../../../constant/color";
import { styles } from "../styles";
import Selector from "../../../../component/common/selector";
import { statusOptions } from "../../../../constant/data";
import { SafeAreaView } from "react-native-safe-area-context";

const INTERESTS_OPTIONS = [
  "Travel",
  "Music",
  "Food",
  "Art",
  "Sports",
  "Reading",
  "Photography",
  "Movies",
  "Gaming",
  "Fitness",
  "Dancing",
  "Cooking",
  "Technology",
  "Nature",
  "Fashion",
  "Animals",
];

interface EditFormData {
  userName: string;
  bio: string;
  location: string;
  status: string;
  age: string;
  gender: string;
  interests: string[];
}

interface EditProfileModalProps {
  visible: boolean;
  editForm: EditFormData;
  isLoading: boolean;
  onClose: () => void;
  onFormChange: (form: EditFormData) => void;
  onInterestToggle: (interest: string) => void;
  onSave: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  visible,
  editForm,
  isLoading,
  onClose,
  onFormChange,
  onInterestToggle,
  onSave,
}) => {
  const renderInterestItem = ({ item }: { item: string }) => {
    const isSelected = editForm.interests.includes(item);

    return (
      <TouchableOpacity
        style={[
          styles.interestOption,
          isSelected && styles.selectedInterestOption,
        ]}
        onPress={() => onInterestToggle(item)}
      >
        <RegularText size="sm" style={isSelected ? { color: "white" } : {}}>
          {item}
        </RegularText>
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <BoldText size="lg">Edit Profile</BoldText>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Age */}
            <View style={styles.modalSection}>
              <RegularText size="sm" style={styles.inputLabel}>
                Age
              </RegularText>
              <TextInput
                style={styles.input}
                placeholder="Your age"
                value={editForm.age}
                onChangeText={(text) =>
                  onFormChange({ ...editForm, age: text })
                }
                keyboardType="numeric"
              />
            </View>
            {/* Bio */}
            <View style={styles.modalSection}>
              <RegularText size="sm" style={styles.inputLabel}>
                Bio
              </RegularText>
              <TextInput
                style={[styles.input, styles.bioInput]}
                placeholder="Tell us about yourself"
                value={editForm.bio}
                onChangeText={(text) =>
                  onFormChange({ ...editForm, bio: text })
                }
                multiline
                numberOfLines={4}
              />
            </View>

            {/* Location */}
            <View style={styles.modalSection}>
              <RegularText size="sm" style={styles.inputLabel}>
                Location
              </RegularText>
              <TextInput
                style={styles.input}
                placeholder="Your location"
                value={editForm.location}
                onChangeText={(text) =>
                  onFormChange({ ...editForm, location: text })
                }
              />
            </View>

            {/* Status */}
            <View style={styles.modalSection}>
              <Selector
                title="Status"
                options={statusOptions}
                placeholder="Select your status"
                value={editForm.status}
                onChange={(value) =>
                  onFormChange({ ...editForm, status: value })
                }
              />
            </View>

            {/* Interests */}
            <View style={styles.modalSection}>
              <RegularText size="sm" style={styles.inputLabel}>
                Interests
              </RegularText>
              <RegularText size="xs" style={{ marginBottom: 8, color: "#666" }}>
                Select your interests (tap to select/deselect)
              </RegularText>
              <FlatList
                data={INTERESTS_OPTIONS}
                renderItem={renderInterestItem}
                keyExtractor={(item) => item}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
                scrollEnabled={false}
              />
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {editForm.interests.map((interest, index) => (
                  <View key={index} style={styles.selectedInterestTag}>
                    <RegularText size="sm">{interest}</RegularText>
                  </View>
                ))}
              </View>
            </View>

            {/* Buttons */}
            <View style={styles.modalButtons}>
              <Button
                label="Cancel"
                func={onClose}
                style={[styles.cancelButton, { marginRight: 12 }]}
                textStyle={{ color: COLORS.brand }}
              />
              <Button
                label={isLoading ? "Saving..." : "Save"}
                func={onSave}
                style={styles.saveButton}
                disable={isLoading}
                isLoading={isLoading}
              />
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
