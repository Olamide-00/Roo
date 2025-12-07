import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { RegularText, BoldText } from "../../../../component/common/text";
import Button from "../../../../component/common/button";
import { COLORS } from "../../../../constant/color";
import { styles } from "../style";

type FilterType = "all" | "attending";

interface MeetupHeaderProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onCreateMeetup: () => void;
}

interface FilterButtonProps {
  type: FilterType;
  label: string;
  activeFilter: FilterType;
  onPress: (type: FilterType) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({
  type,
  label,
  activeFilter,
  onPress,
}) => (
  <TouchableOpacity
    style={[
      styles.filterButton,
      activeFilter === type && styles.activeFilterButton,
    ]}
    onPress={() => onPress(type)}
  >
    <RegularText
      size="sm"
      color={activeFilter === type ? "white" : COLORS.brand}
    >
      {label}
    </RegularText>
  </TouchableOpacity>
);

export const MeetupHeader: React.FC<MeetupHeaderProps> = ({
  activeFilter,
  onFilterChange,
  onCreateMeetup,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <BoldText size="xl" style={styles.headerTitle}>
          Meetups
        </BoldText>
        <Button
          label="Create Meetup"
          func={onCreateMeetup}
          width="40%"
          style={{ backgroundColor: COLORS.text, paddingVertical: 10 }}
        />
      </View>

      <RegularText size="sm" color="gray" style={styles.headerSubtitle}>
        Discover amazing events happening around you
      </RegularText>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        <FilterButton
          type="all"
          label="All Meetups"
          activeFilter={activeFilter}
          onPress={onFilterChange}
        />
        <FilterButton
          type="attending"
          label="Attending"
          activeFilter={activeFilter}
          onPress={onFilterChange}
        />
      </ScrollView>
    </View>
  );
};
