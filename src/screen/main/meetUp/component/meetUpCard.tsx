// MeetupCard.tsx
import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { RegularText, BoldText } from "../../../../component/common/text";
import Button from "../../../../component/common/button";
import { COLORS } from "../../../../constant/color";
import { styles } from "../style";

interface MeetupEvent {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  image: any;
  isPrivate: boolean;
  attendees: number;
  maxAttendees?: number;
  accepted: boolean;
  requested: boolean;
  category: string;
}

interface MeetupCardProps {
  item: MeetupEvent;
  onAccept: (id: string) => void;
  onRequest: (id: string) => void;
  isJoining?: boolean;
  isAttendingTab?: boolean;
}

const getCategoryColor = (category: string) => {
  const colors: { [key: string]: string } = {
    Tech: "#007AFF",
    Business: "#FF9500",
    Social: "#34C759",
    Culture: "#AF52DE",
  };
  return colors[category] || "#FF2D55";
};

export const MeetupCard: React.FC<MeetupCardProps> = ({
  item,
  onAccept,
  onRequest,
  isJoining,
  isAttendingTab,
}) => {
  const isRequested = item.requested && !item.accepted;
  const buttonStyle = {
    backgroundColor: item.accepted
      ? "#34C759"
      : isRequested
        ? "#FF9500"
        : COLORS.brand,
    borderRadius: 12,
    paddingVertical: 14,
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {/* <Image source={item.image} style={styles.cardImage} /> */}
        <View style={styles.overlay} />
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: getCategoryColor(item.category) + "30" },
          ]}
        >
          <RegularText size="xs" color="white" style={{ fontWeight: "600" }}>
            {item.category}
          </RegularText>
        </View>
        <View style={[styles.typeBadge, styles.typeBadgeOverlay]}>
          <RegularText size="xs" color="white" style={{ fontWeight: "600" }}>
            {item.isPrivate ? "🔒 Private" : "🌐 General"}
          </RegularText>
        </View>
      </View>

      <View style={styles.cardContent}>
        <BoldText size="lg" style={styles.cardTitle}>
          {item.title}
        </BoldText>

        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <RegularText size="sm">📍</RegularText>
          </View>
          <RegularText size="sm" color="gray" style={styles.locationText}>
            {item.location}
          </RegularText>
        </View>

        <View style={styles.dateTimeRow}>
          <View style={styles.dateIcon}>
            <RegularText size="sm">📅</RegularText>
          </View>
          <RegularText size="sm" color="gray">
            {item.date}
          </RegularText>
          <View style={styles.timeIcon}>
            <RegularText size="sm">🕐</RegularText>
          </View>
          <RegularText size="sm" color="gray">
            {item.time}
          </RegularText>
        </View>

        {!item.isPrivate && (
          <View style={styles.attendeesRow}>
            <View style={styles.attendeesIcon}>
              <RegularText size="sm">👥</RegularText>
            </View>
            <RegularText size="sm" color="gray">
              {item.attendees}
              {item.maxAttendees && `/${item.maxAttendees}`} attending
            </RegularText>
          </View>
        )}

        {!item.isPrivate && item.maxAttendees && (
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${(item.attendees / item.maxAttendees) * 100}%`,
                  backgroundColor: getCategoryColor(item.category),
                },
              ]}
            />
          </View>
        )}

        <View style={styles.buttonContainer}>
          {item.isPrivate ? (
            <Button
              label={item.requested ? "Requested" : "Request to Join"}
              func={() => onRequest(item.id)}
              width="100%"
              style={buttonStyle}
              isLoading={isJoining}
              disable={isAttendingTab && item.requested}
            />
          ) : (
            <Button
              label={item.accepted ? "✓ Going" : "Join Event"}
              func={() => onAccept(item.id)}
              width="100%"
              style={buttonStyle}
              isLoading={isJoining}
              disable={isAttendingTab && item.accepted}
            />
          )}
        </View>
      </View>
    </View>
  );
};
