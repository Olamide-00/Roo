// CreateMeetupModal.tsx
import React, { useState } from "react";
import {
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  View,
  Text,
  Animated,
} from "react-native";
import { RegularText, BoldText } from "../../../../component/common/text";
import Button from "../../../../component/common/button";
import { COLORS } from "../../../../constant/color";
import { styles } from "../style";

interface NewMeetupData {
  title: string;
  location: string;
  date: string;
  time: string;
  category: string;
  isPrivate: boolean;
  maxAttendees: string;
}

interface CreateMeetupModalProps {
  visible: boolean;
  onClose: () => void;
  newMeetup: NewMeetupData;
  onUpdateMeetup: (data: NewMeetupData) => void;
  onCreateMeetup: () => void;
  isLoading: boolean;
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

// Custom Date Picker Component
const DatePicker: React.FC<{
  visible: boolean;
  onClose: () => void;
  onSelect: (date: string) => void;
  selectedDate: string;
}> = ({ visible, onClose, onSelect, selectedDate }) => {
  const [currentDate] = useState(new Date());
  
  // Helper function to safely parse date
  const parseSelectedDate = (dateString: string) => {
    if (!dateString) return null;
    
    try {
      // Parse MM/DD/YYYY format
      const parts = dateString.split('/');
      if (parts.length === 3) {
        const month = parseInt(parts[0]) - 1; // Month is 0-indexed
        const day = parseInt(parts[1]);
        const year = parseInt(parts[2]);
        
        // Validate the parsed values
        if (month >= 0 && month <= 11 && day >= 1 && day <= 31 && year >= 2024 && year <= 2100) {
          const date = new Date(year, month, day);
          // Verify the date is valid (handles cases like Feb 30)
          if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
            return date;
          }
        }
      }
    } catch (error) {
      console.warn('Error parsing date:', error);
    }
    return null;
  };
  
  const parsedDate = parseSelectedDate(selectedDate);
  
  const [selectedDay, setSelectedDay] = useState(
    parsedDate ? parsedDate.getDate() : currentDate.getDate()
  );
  const [selectedMonth, setSelectedMonth] = useState(
    parsedDate ? parsedDate.getMonth() : currentDate.getMonth()
  );
  const [selectedYear, setSelectedYear] = useState(
    parsedDate ? parsedDate.getFullYear() : currentDate.getFullYear()
  );

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const isPastDate = (day: number, month: number, year: number) => {
    const today = new Date();
    const checkDate = new Date(year, month, day);
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return checkDate < todayStart;
  };

  const formatDate = () => {
    return `${String(selectedMonth + 1).padStart(2, '0')}/${String(selectedDay).padStart(2, '0')}/${selectedYear}`;
  };

  const handleConfirm = () => {
    // Double check that the selected date is not in the past
    if (!isPastDate(selectedDay, selectedMonth, selectedYear)) {
      onSelect(formatDate());
      onClose();
    }
  };

  const handleMonthChange = (newMonth: number) => {
    let adjustedMonth = newMonth;
    let adjustedYear = selectedYear;
    
    if (newMonth < 0) {
      adjustedMonth = 11;
      adjustedYear = selectedYear - 1;
    } else if (newMonth > 11) {
      adjustedMonth = 0;
      adjustedYear = selectedYear + 1;
    }
    
    // Don't allow going to past months
    const today = new Date();
    const newDate = new Date(adjustedYear, adjustedMonth, 1);
    const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    
    if (newDate >= currentMonthStart) {
      setSelectedMonth(adjustedMonth);
      setSelectedYear(adjustedYear);
      
      // Adjust selected day if it doesn't exist in the new month
      const daysInNewMonth = getDaysInMonth(adjustedMonth, adjustedYear);
      if (selectedDay > daysInNewMonth) {
        setSelectedDay(daysInNewMonth);
      }
    }
  };

  const handleYearChange = (increment: number) => {
    const newYear = selectedYear + increment;
    const today = new Date();
    
    // Don't allow past years, and limit future years to reasonable range
    if (newYear >= today.getFullYear() && newYear <= today.getFullYear() + 10) {
      setSelectedYear(newYear);
      
      // If we're in the current year, ensure we can't select past months
      if (newYear === today.getFullYear() && selectedMonth < today.getMonth()) {
        setSelectedMonth(today.getMonth());
        setSelectedDay(today.getDate());
      }
      
      // Adjust selected day if it doesn't exist in the new month/year
      const daysInNewMonth = getDaysInMonth(selectedMonth, newYear);
      if (selectedDay > daysInNewMonth) {
        setSelectedDay(daysInNewMonth);
      }
    }
  };

  const renderDays = () => {
    const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
    const days = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const isPast = isPastDate(day, selectedMonth, selectedYear);
      
      days.push(
        <TouchableOpacity
          key={day}
          style={[
            datePickerStyles.dayButton,
            selectedDay === day && !isPast && datePickerStyles.selectedDay,
            isPast && datePickerStyles.pastDay
          ]}
          onPress={() => {
            if (!isPast) {
              setSelectedDay(day);
            }
          }}
          disabled={isPast}
        >
          <Text style={[
            datePickerStyles.dayText,
            selectedDay === day && !isPast && datePickerStyles.selectedDayText,
            isPast && datePickerStyles.pastDayText
          ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }
    
    return days;
  };

  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={datePickerStyles.overlay}>
        <View style={datePickerStyles.container}>
          <View style={datePickerStyles.header}>
            <Text style={datePickerStyles.title}>Select Date</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={datePickerStyles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={datePickerStyles.monthYearSelector}>
            <TouchableOpacity
              style={datePickerStyles.monthYearButton}
              onPress={() => handleMonthChange(selectedMonth - 1)}
            >
              <Text style={datePickerStyles.navButton}>←</Text>
            </TouchableOpacity>
            
            <View style={datePickerStyles.monthYearDisplay}>
              <Text style={datePickerStyles.monthText}>{months[selectedMonth]}</Text>
              <Text style={datePickerStyles.yearText}>{selectedYear}</Text>
            </View>
            
            <TouchableOpacity
              style={datePickerStyles.monthYearButton}
              onPress={() => handleMonthChange(selectedMonth + 1)}
            >
              <Text style={datePickerStyles.navButton}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={datePickerStyles.yearControls}>
            <TouchableOpacity
              style={datePickerStyles.yearButton}
              onPress={() => handleYearChange(-1)}
            >
              <Text style={datePickerStyles.yearButtonText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={datePickerStyles.yearButton}
              onPress={() => handleYearChange(1)}
            >
              <Text style={datePickerStyles.yearButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={datePickerStyles.daysContainer} showsVerticalScrollIndicator={false}>
            <View style={datePickerStyles.daysGrid}>
              {renderDays()}
            </View>
          </ScrollView>

          <View style={datePickerStyles.actions}>
            <TouchableOpacity style={datePickerStyles.cancelButton} onPress={onClose}>
              <Text style={datePickerStyles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                datePickerStyles.confirmButton,
                isPastDate(selectedDay, selectedMonth, selectedYear) && datePickerStyles.disabledButton
              ]} 
              onPress={handleConfirm}
              disabled={isPastDate(selectedDay, selectedMonth, selectedYear)}
            >
              <Text style={[
                datePickerStyles.confirmText,
                isPastDate(selectedDay, selectedMonth, selectedYear) && datePickerStyles.disabledText
              ]}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Custom Time Picker Component
const TimePicker: React.FC<{
  visible: boolean;
  onClose: () => void;
  onSelect: (time: string) => void;
  selectedTime: string;
}> = ({ visible, onClose, onSelect, selectedTime }) => {
  const [selectedHour, setSelectedHour] = useState(
    selectedTime ? parseInt(selectedTime.split(':')[0]) || 12 : 12
  );
  const [selectedMinute, setSelectedMinute] = useState(
    selectedTime ? parseInt(selectedTime.split(':')[1]) || 0 : 0
  );
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>(
    selectedTime ? (selectedTime.includes('PM') ? 'PM' : 'AM') : 'PM'
  );

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);

  const formatTime = () => {
    return `${selectedHour}:${String(selectedMinute).padStart(2, '0')} ${selectedPeriod}`;
  };

  const handleConfirm = () => {
    onSelect(formatTime());
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={timePickerStyles.overlay}>
        <View style={timePickerStyles.container}>
          <View style={timePickerStyles.header}>
            <Text style={timePickerStyles.title}>Select Time</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={timePickerStyles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={timePickerStyles.timeDisplay}>
            <Text style={timePickerStyles.timeText}>{formatTime()}</Text>
          </View>

          <View style={timePickerStyles.pickerContainer}>
            <View style={timePickerStyles.pickerColumn}>
              <Text style={timePickerStyles.pickerLabel}>Hour</Text>
              <ScrollView style={timePickerStyles.picker} showsVerticalScrollIndicator={false}>
                {hours.map((hour) => (
                  <TouchableOpacity
                    key={hour}
                    style={[
                      timePickerStyles.pickerItem,
                      selectedHour === hour && timePickerStyles.selectedPickerItem
                    ]}
                    onPress={() => setSelectedHour(hour)}
                  >
                    <Text style={[
                      timePickerStyles.pickerText,
                      selectedHour === hour && timePickerStyles.selectedPickerText
                    ]}>
                      {hour}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={timePickerStyles.pickerColumn}>
              <Text style={timePickerStyles.pickerLabel}>Minute</Text>
              <ScrollView style={timePickerStyles.picker} showsVerticalScrollIndicator={false}>
                {minutes.map((minute) => (
                  <TouchableOpacity
                    key={minute}
                    style={[
                      timePickerStyles.pickerItem,
                      selectedMinute === minute && timePickerStyles.selectedPickerItem
                    ]}
                    onPress={() => setSelectedMinute(minute)}
                  >
                    <Text style={[
                      timePickerStyles.pickerText,
                      selectedMinute === minute && timePickerStyles.selectedPickerText
                    ]}>
                      {String(minute).padStart(2, '0')}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={timePickerStyles.pickerColumn}>
              <Text style={timePickerStyles.pickerLabel}>Period</Text>
              <View style={timePickerStyles.periodContainer}>
                {['AM', 'PM'].map((period) => (
                  <TouchableOpacity
                    key={period}
                    style={[
                      timePickerStyles.periodButton,
                      selectedPeriod === period && timePickerStyles.selectedPeriodButton
                    ]}
                    onPress={() => setSelectedPeriod(period as 'AM' | 'PM')}
                  >
                    <Text style={[
                      timePickerStyles.periodText,
                      selectedPeriod === period && timePickerStyles.selectedPeriodText
                    ]}>
                      {period}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <View style={timePickerStyles.actions}>
            <TouchableOpacity style={timePickerStyles.cancelButton} onPress={onClose}>
              <Text style={timePickerStyles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={timePickerStyles.confirmButton} onPress={handleConfirm}>
              <Text style={timePickerStyles.confirmText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const CreateMeetupModal: React.FC<CreateMeetupModalProps> = ({
  visible,
  onClose,
  newMeetup,
  onUpdateMeetup,
  onCreateMeetup,
  isLoading,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  return (
    <>
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <BoldText size="lg">Create New Meetup</BoldText>
              <TouchableOpacity onPress={onClose}>
                <RegularText size="lg">✕</RegularText>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm}>
              <View style={styles.inputGroup}>
                <RegularText size="sm" style={styles.inputLabel}>
                  Event Title
                </RegularText>
                <TextInput
                  style={styles.input}
                  value={newMeetup.title}
                  onChangeText={(text) =>
                    onUpdateMeetup({ ...newMeetup, title: text })
                  }
                  placeholder="Enter event title"
                />
              </View>

              <View style={styles.inputGroup}>
                <RegularText size="sm" style={styles.inputLabel}>
                  Location
                </RegularText>
                <TextInput
                  style={styles.input}
                  value={newMeetup.location}
                  onChangeText={(text) =>
                    onUpdateMeetup({ ...newMeetup, location: text })
                  }
                  placeholder="Enter location"
                />
              </View>

              <View style={styles.inputRow}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                  <RegularText size="sm" style={styles.inputLabel}>
                    Date
                  </RegularText>
                  <TouchableOpacity
                    style={[styles.input, pickerInputStyles.pickerInput]}
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Text style={[
                      pickerInputStyles.pickerInputText,
                      !newMeetup.date && pickerInputStyles.placeholder
                    ]}>
                      {newMeetup.date || "Select Date"}
                    </Text>
                    <Text style={pickerInputStyles.icon}>📅</Text>
                  </TouchableOpacity>
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <RegularText size="sm" style={styles.inputLabel}>
                    Time
                  </RegularText>
                  <TouchableOpacity
                    style={[styles.input, pickerInputStyles.pickerInput]}
                    onPress={() => setShowTimePicker(true)}
                  >
                    <Text style={[
                      pickerInputStyles.pickerInputText,
                      !newMeetup.time && pickerInputStyles.placeholder
                    ]}>
                      {newMeetup.time || "Select Time"}
                    </Text>
                    <Text style={pickerInputStyles.icon}>🕒</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <RegularText size="sm" style={styles.inputLabel}>
                  Category
                </RegularText>
                <View style={styles.categoryOptions}>
                  {["Tech", "Business", "Social", "Culture"].map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryOption,
                        newMeetup.category === category &&
                          styles.selectedCategoryOption,
                        { borderColor: getCategoryColor(category) },
                      ]}
                      onPress={() => onUpdateMeetup({ ...newMeetup, category })}
                    >
                      <RegularText
                        size="sm"
                        color={newMeetup.category === category ? "white" : "gray"}
                      >
                        {category}
                      </RegularText>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <RegularText size="sm" style={styles.inputLabel}>
                  Max Attendees (optional)
                </RegularText>
                <TextInput
                  style={styles.input}
                  value={newMeetup.maxAttendees}
                  onChangeText={(text) =>
                    onUpdateMeetup({ ...newMeetup, maxAttendees: text })
                  }
                  placeholder="Enter number"
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.privacyOption}>
                  <TouchableOpacity
                    style={styles.radioButton}
                    onPress={() =>
                      onUpdateMeetup({
                        ...newMeetup,
                        isPrivate: !newMeetup.isPrivate,
                      })
                    }
                  >
                    {newMeetup.isPrivate && <View style={styles.radioSelected} />}
                  </TouchableOpacity>
                  <RegularText size="sm">
                    Private Event (requires approval)
                  </RegularText>
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <Button
                label="Cancel"
                func={onClose}
                width="48%"
                style={{ backgroundColor: "#ccc", paddingVertical: 12 }}
              />
              <Button
                label="Create Event"
                func={onCreateMeetup}
                width="48%"
                style={{ backgroundColor: COLORS.brand, paddingVertical: 12 }}
                isLoading={isLoading}
              />
            </View>
          </View>
        </View>
      </Modal>

      <DatePicker
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        onSelect={(date) => onUpdateMeetup({ ...newMeetup, date })}
        selectedDate={newMeetup.date}
      />

      <TimePicker
        visible={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        onSelect={(time) => onUpdateMeetup({ ...newMeetup, time })}
        selectedTime={newMeetup.time}
      />
    </>
  );
};

// Styles for picker inputs
const pickerInputStyles = {
  pickerInput: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  pickerInputText: {
    fontSize: 16,
    color: '#333',
  },
  placeholder: {
    color: '#999',
  },
  icon: {
    fontSize: 18,
  },
};

// Styles for date picker
const datePickerStyles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#333',
  },
  closeButton: {
    fontSize: 20,
    color: '#666',
  },
  monthYearSelector: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  monthYearButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  navButton: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '600' as const,
  },
  monthYearDisplay: {
    alignItems: 'center' as const,
  },
  monthText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#333',
  },
  yearText: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  yearControls: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    gap: 20,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  yearButton: {
    padding: 8,
    backgroundColor: '#e3f2fd',
    borderRadius: 6,
    minWidth: 30,
    alignItems: 'center' as const,
  },
  yearButtonText: {
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '600' as const,
  },
  daysContainer: {
    maxHeight: 300,
  },
  daysGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    padding: 20,
    justifyContent: 'space-between' as const,
  },
  dayButton: {
    width: '13%',
    aspectRatio: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  selectedDay: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  dayText: {
    fontSize: 16,
    color: '#333',
  },
  selectedDayText: {
    color: '#fff',
    fontWeight: '600' as const,
  },
  pastDay: {
    backgroundColor: '#f0f0f0',
    opacity: 0.5,
  },
  pastDayText: {
    color: '#ccc',
  },
  actions: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    marginRight: 10,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    alignItems: 'center' as const,
  },
  confirmButton: {
    flex: 1,
    padding: 15,
    marginLeft: 10,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    alignItems: 'center' as const,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  cancelText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600' as const,
  },
  confirmText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600' as const,
  },
  disabledText: {
    color: '#999',
  },
};

// Styles for time picker
const timePickerStyles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '90%',
    maxHeight: '70%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#333',
  },
  closeButton: {
    fontSize: 20,
    color: '#666',
  },
  timeDisplay: {
    alignItems: 'center' as const,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  timeText: {
    fontSize: 28,
    fontWeight: '300' as const,
    color: '#007AFF',
  },
  pickerContainer: {
    flexDirection: 'row' as const,
    padding: 20,
    justifyContent: 'space-around' as const,
  },
  pickerColumn: {
    flex: 1,
    alignItems: 'center' as const,
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#666',
    marginBottom: 10,
  },
  picker: {
    height: 150,
    width: '100%',
  },
  pickerItem: {
    padding: 12,
    alignItems: 'center' as const,
    borderRadius: 8,
    marginBottom: 5,
  },
  selectedPickerItem: {
    backgroundColor: '#007AFF',
  },
  pickerText: {
    fontSize: 18,
    color: '#333',
  },
  selectedPickerText: {
    color: '#fff',
    fontWeight: '600' as const,
  },
  periodContainer: {
    width: '100%',
  },
  periodButton: {
    padding: 12,
    alignItems: 'center' as const,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  selectedPeriodButton: {
    backgroundColor: '#007AFF',
  },
  periodText: {
    fontSize: 16,
    color: '#333',
  },
  selectedPeriodText: {
    color: '#fff',
    fontWeight: '600' as const,
  },
  actions: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    marginRight: 10,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    alignItems: 'center' as const,
  },
  confirmButton: {
    flex: 1,
    padding: 15,
    marginLeft: 10,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    alignItems: 'center' as const,
  },
  cancelText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600' as const,
  },
  confirmText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600' as const,
  },
};