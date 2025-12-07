import React, { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { RegularText, BoldText } from "../../../component/common/text";
import Button from "../../../component/common/button";
import { COLORS } from "../../../constant/color";
import { useMeetUp } from "../../../api/hook/useMeetUp";
import { MeetupCard } from "./component/meetUpCard";
import { CreateMeetupModal } from "./component/meetupModal";
import { MeetupHeader } from "./component/meetupHeader";
import { styles } from "./style";
import MeetupCardSkeleton from "../../../component/loadingState/meetUp";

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

interface NewMeetupData {
  title: string;
  location: string;
  date: string;
  time: string;
  category: string;
  isPrivate: boolean;
  maxAttendees: string;
}

type FilterType = "all" | "attending";

// Helper function to safely format date
const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return "Invalid Date";
    }
    return date.toLocaleDateString();
  } catch (error) {
    return "Invalid Date";
  }
};

// Helper function to safely format time
const formatTime = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return "Invalid Time";
    }
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch (error) {
    return "Invalid Time";
  }
};

// Helper function to combine date and time strings into a proper Date object
const combineDateAndTime = (dateString: string, timeString: string): Date | null => {
  try {
    if (!dateString || !timeString) {
      return null;
    }

    // Parse date string (MM/DD/YYYY format)
    const dateParts = dateString.split('/');
    if (dateParts.length !== 3) {
      return null;
    }

    const month = parseInt(dateParts[0]) - 1; // Month is 0-indexed
    const day = parseInt(dateParts[1]);
    const year = parseInt(dateParts[2]);

    // Parse time string (H:MM AM/PM format)
    const timeRegex = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i;
    const timeMatch = timeString.match(timeRegex);
    
    if (!timeMatch) {
      return null;
    }

    let hour = parseInt(timeMatch[1]);
    const minute = parseInt(timeMatch[2]);
    const period = timeMatch[3].toUpperCase();

    // Convert to 24-hour format
    if (period === 'PM' && hour !== 12) {
      hour += 12;
    } else if (period === 'AM' && hour === 12) {
      hour = 0;
    }

    // Validate parsed values
    if (
      month < 0 || month > 11 ||
      day < 1 || day > 31 ||
      year < 2024 || year > 2100 ||
      hour < 0 || hour > 23 ||
      minute < 0 || minute > 59
    ) {
      return null;
    }

    const combinedDate = new Date(year, month, day, hour, minute);
    
    // Verify the date is valid
    if (
      combinedDate.getFullYear() === year &&
      combinedDate.getMonth() === month &&
      combinedDate.getDate() === day &&
      combinedDate.getHours() === hour &&
      combinedDate.getMinutes() === minute
    ) {
      return combinedDate;
    }

    return null;
  } catch (error) {
    console.warn('Error combining date and time:', error);
    return null;
  }
};

export default function MeetUp() {
  const [meetups, setMeetups] = useState<MeetupEvent[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [newMeetup, setNewMeetup] = useState<NewMeetupData>({
    title: "",
    location: "",
    date: "",
    time: "",
    category: "Tech",
    isPrivate: false,
    maxAttendees: "",
  });

  // useMeetUp hooks
  const { useCreateMeetUp, useAllMeetUps, useJoinMeetUp, useJoinedMeetUps } =
    useMeetUp();
  const createMeetUp = useCreateMeetUp();
  const joinMeetUp = useJoinMeetUp();
  const { data: allMeetupsData, isLoading, error, refetch } = useAllMeetUps();
  const { data: joinedMeetupsData, refetch: refetchJoined } =
    useJoinedMeetUps();

  // Data mapping with joined status
  useEffect(() => {
    if (allMeetupsData && Array.isArray(allMeetupsData)) {
      // Get array of joined meetup IDs
      const joinedIds =
        joinedMeetupsData && Array.isArray(joinedMeetupsData)
          ? joinedMeetupsData.map((item) => item._id || item.id)
          : [];

      const mapped = allMeetupsData.map((item, index) => {
        const validId = item._id || item.id;
        const isJoined = joinedIds.includes(validId);

        const meetupEvent: MeetupEvent = {
          id: validId || `temp-${index}`,
          title: item.name || "Untitled Event",
          location: item.address || "No location",
          date: item.dateTime ? formatDate(item.dateTime) : "No date",
          time: item.dateTime ? formatTime(item.dateTime) : "No time",
          image: require("../../../../assets/image/photo1.png"),
          isPrivate: item.type === "private",
          attendees: item.attendees?.length || 0,
          maxAttendees: undefined,
          accepted: isJoined,
          requested: false,
          category: "Tech",
        };

        return meetupEvent;
      });

      setMeetups(mapped);
    }
  }, [allMeetupsData, joinedMeetupsData]);

  const handleAccept = (id: string) => {
    // Validate ID
    if (!id || id === "undefined" || id === "null" || id.startsWith("temp-")) {
      Alert.alert("Error", "Invalid meetup ID. Please refresh the page.");
      return;
    }

    // Check if it's a valid ObjectId format (24 character hex string)
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      Alert.alert(
        "Error",
        "Invalid meetup ID format. Please refresh the page.",
      );
      return;
    }

    const currentMeetup = meetups.find((m) => m.id === id);
    const isCurrentlyAccepted = currentMeetup?.accepted || false;

    // join meetUp
    joinMeetUp.mutate(
      { id },
      {
        onSuccess: () => {
          // Update local state optimistically
          setMeetups((prevMeetups) =>
            prevMeetups.map((meetup) =>
              meetup.id === id
                ? {
                    ...meetup,
                    accepted: !meetup.accepted,
                    requested: meetup.accepted ? false : meetup.requested,
                    attendees: meetup.accepted
                      ? meetup.attendees - 1
                      : meetup.attendees + 1,
                  }
                : meetup,
            ),
          );

          // Refetch joined meetups to sync with server
          refetchJoined();

          Alert.alert(
            "Success",
            isCurrentlyAccepted
              ? "Left event successfully!"
              : "Joined event successfully!",
          );
        },
        onError: (error: any) => {
          console.error("Join meetup error:", error);
          Alert.alert(
            "Error",
            error?.response?.data?.message ||
              error?.message ||
              "Failed to join/leave event",
          );
        },
      },
    );
  };

  const handleRequest = (id: string) => {
    // For private events, you might need a separate API call
    // For now, just update local state
    setMeetups((prevMeetups) =>
      prevMeetups.map((meetup) =>
        meetup.id === id
          ? {
              ...meetup,
              requested: !meetup.requested,
              accepted: meetup.requested ? false : meetup.accepted,
            }
          : meetup,
      ),
    );

    const currentMeetup = meetups.find((m) => m.id === id);
    Alert.alert(
      "Success",
      currentMeetup?.requested
        ? "Request cancelled!"
        : "Request sent successfully!",
    );
  };

  const handleCreateMeetup = () => {
    // Validation
    if (
      !newMeetup.title ||
      !newMeetup.location ||
      !newMeetup.date ||
      !newMeetup.time
    ) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    // Combine date and time into a proper Date object
    const combinedDateTime = combineDateAndTime(newMeetup.date, newMeetup.time);
    
    if (!combinedDateTime) {
      Alert.alert("Error", "Invalid date or time format. Please check your selection.");
      return;
    }

    // Check if the selected date/time is in the future
    const now = new Date();
    if (combinedDateTime <= now) {
      Alert.alert("Error", "Please select a future date and time for your meetup.");
      return;
    }

    const payload = {
      name: newMeetup.title,
      address: newMeetup.location,
      dateTime: combinedDateTime.toISOString(),
      type: newMeetup.isPrivate ? "private" : "general",
      photo: "https://placehold.co/300x200",
    };

    createMeetUp.mutate(payload, {
      onSuccess: () => {
        Alert.alert("Success", "Meetup created successfully!");
        refetch(); 
        refetchJoined(); 
        setModalVisible(false);
        setNewMeetup({
          title: "",
          location: "",
          date: "",
          time: "",
          category: "Tech",
          isPrivate: false,
          maxAttendees: "",
        });
      },
      onError: (err: any) => {
        console.error("Create meetup error:", err);
        Alert.alert(
          "Error",
          err?.response?.data?.message || 
          err?.message || 
          "Failed to create meetup. Please check your input and try again.",
        );
      },
    });
  };

  const filteredMeetups = meetups.filter((meetup) => {
    switch (activeFilter) {
      case "attending":
        return meetup.accepted;
      default:
        return true;
    }
  });

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <BoldText size="lg" style={styles.emptyTitle}>
        {activeFilter === "attending"
          ? "No events you're attending"
          : "No meetups available"}
      </BoldText>
      <RegularText size="md" color="gray" style={styles.emptyText}>
        {activeFilter === "attending"
          ? "Join some events to see them here!"
          : "Be the first to create a meetup!"}
      </RegularText>
      {activeFilter === "all" && (
        <Button
          label="Create Your First Meetup"
          func={() => setModalVisible(true)}
          width="80%"
          style={{ marginTop: 16, backgroundColor: COLORS.brand }}
        />
      )}
    </View>
  );

  return (
    <View style={styles.root}>
      <MeetupHeader
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onCreateMeetup={() => setModalVisible(true)}
      />

      {isLoading ? (
        <View style={{paddingHorizontal: 20, marginTop: 20}}>
          <MeetupCardSkeleton/>
          </View>
      ) : error ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <RegularText color="red">Failed to load meetups</RegularText>
          <RegularText
            color="gray"
            style={{ marginTop: 5, textAlign: "center" }}
          >
            {error?.message || "Unknown error occurred"}
          </RegularText>
          <Button
            label="Retry"
            func={() => {
              refetch();
              refetchJoined();
            }}
            width="50%"
            style={{ marginTop: 10, backgroundColor: COLORS.brand }}
          />
        </View>
      ) : (
        <FlatList
          data={filteredMeetups}
          renderItem={({ item }) => (
            <MeetupCard
              item={item}
              onAccept={handleAccept}
              onRequest={handleRequest}
              isJoining={
                joinMeetUp.isPending && joinMeetUp.variables?.id === item.id
              }
              isAttendingTab={activeFilter === "attending"}
            />
          )}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContainer,
            filteredMeetups.length === 0 && styles.emptyListContainer,
          ]}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={<EmptyState />}
        />
      )}

      <CreateMeetupModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        newMeetup={newMeetup}
        onUpdateMeetup={setNewMeetup}
        onCreateMeetup={handleCreateMeetup}
        isLoading={createMeetUp.isPending}
      />
    </View>
  );
}