import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

interface TimePickerProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (time: string) => void;
  title: string;
}

export const TimePickerComponent: React.FC<TimePickerProps> = ({
  visible,
  onClose,
  onSelect,
  title,
}) => {
  const [selectedHour, setSelectedHour] = useState(0);
  const [selectedMinute, setSelectedMinute] = useState(0);

  const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

  const handleSelectTime = () => {
    const time = `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')}`;
    onSelect(time);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* HLAVIČKA */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancelButton}>Zrušit</Text>
            </TouchableOpacity>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={handleSelectTime}>
              <Text style={styles.okButton}>OK</Text>
            </TouchableOpacity>
          </View>

          {/* VÝBĚR ČASU */}
          <View style={styles.timePickerContainer}>
            {/* HODINY */}
            <View style={styles.pickerColumn}>
              <Text style={styles.columnLabel}>Hodiny</Text>
              <ScrollView
                style={styles.scrollPicker}
                showsVerticalScrollIndicator={false}
              >
                {hours.map((hour) => (
                  <TouchableOpacity
                    key={hour}
                    style={[
                      styles.timeOption,
                      parseInt(hour) === selectedHour && styles.selectedTimeOption,
                    ]}
                    onPress={() => setSelectedHour(parseInt(hour))}
                  >
                    <Text
                      style={[
                        styles.timeOptionText,
                        parseInt(hour) === selectedHour && styles.selectedTimeOptionText,
                      ]}
                    >
                      {hour}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* ODDĚLOVAČ */}
            <Text style={styles.separator}>:</Text>

            {/* MINUTY */}
            <View style={styles.pickerColumn}>
              <Text style={styles.columnLabel}>Minuty</Text>
              <ScrollView
                style={styles.scrollPicker}
                showsVerticalScrollIndicator={false}
              >
                {minutes.map((minute) => (
                  <TouchableOpacity
                    key={minute}
                    style={[
                      styles.timeOption,
                      parseInt(minute) === selectedMinute && styles.selectedTimeOption,
                    ]}
                    onPress={() => setSelectedMinute(parseInt(minute))}
                  >
                    <Text
                      style={[
                        styles.timeOptionText,
                        parseInt(minute) === selectedMinute && styles.selectedTimeOptionText,
                      ]}
                    >
                      {minute}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          {/* NÁHLED VYBRANÉHO ČASU */}
          <View style={styles.preview}>
            <Text style={styles.previewLabel}>Vybraný čas:</Text>
            <Text style={styles.previewTime}>
              {String(selectedHour).padStart(2, '0')}:{String(selectedMinute).padStart(2, '0')}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: 'white',
  },
  cancelButton: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  okButton: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  timePickerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  pickerColumn: {
    width: 80,
    alignItems: 'center',
  },
  columnLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    fontWeight: '500',
  },
  scrollPicker: {
    height: 200,
  },
  timeOption: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginVertical: 4,
    borderRadius: 8,
  },
  selectedTimeOption: {
    backgroundColor: '#E8F0FE',
    borderLeftWidth: 3,
    borderLeftColor: '#4A90E2',
  },
  timeOptionText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
    textAlign: 'center',
  },
  selectedTimeOptionText: {
    color: '#4A90E2',
    fontWeight: '600',
  },
  separator: {
    fontSize: 32,
    fontWeight: '300',
    marginHorizontal: 8,
    color: '#333',
  },
  preview: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: 'white',
    alignItems: 'center',
  },
  previewLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  previewTime: {
    fontSize: 32,
    fontWeight: '600',
    color: '#4A90E2',
  },
});
