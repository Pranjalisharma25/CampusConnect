
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function EventDetailsScreen({
  route,
  navigation,
  bookmarks,
  toggleBookmark,
}) {
  const { event } = route.params;

  const isSaved = bookmarks.some(
    (item) => item.id === event.id
  );

  const details = [
    {
      icon: 'calendar-outline',
      label: 'Date',
      value: event.date,
    },
    {
      icon: 'time-outline',
      label: 'Time',
      value: event.time,
    },
    {
      icon: 'location-outline',
      label: 'Venue',
      value: event.venue,
    },
    {
      icon: 'people-outline',
      label: 'Organized by',
      value: event.organizer,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="arrow-back"
            size={25}
            color="#24364B"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Event details</Text>

        <TouchableOpacity onPress={() => toggleBookmark(event)}>
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={25}
            color="#24364B"
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text style={styles.category}>{event.category}</Text>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.bannerText}>
            {event.organizer}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Event information
        </Text>

        {details.map((item) => (
          <View key={item.label} style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Ionicons
                name={item.icon}
                size={22}
                color="#24364B"
              />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.label}>{item.label}</Text>
              <Text style={styles.value}>{item.value}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>
          About the event
        </Text>

        <Text style={styles.description}>
          {event.description}
        </Text>

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#C77B45"
          />
          <Text style={styles.noteText}>
            Contact the organizing department for participation
            and registration details.
          </Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[
          styles.saveButton,
          isSaved && styles.savedButton,
        ]}
        onPress={() => toggleBookmark(event)}
      >
        <Ionicons
          name={isSaved ? 'checkmark-circle' : 'bookmark-outline'}
          size={21}
          color={isSaved ? '#24364B' : '#FFFFFF'}
        />

        <Text
          style={[
            styles.buttonText,
            isSaved && styles.savedText,
          ]}
        >
          {isSaved ? 'Saved to your events' : 'Save event'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
    paddingHorizontal: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#24364B',
  },
  banner: {
    backgroundColor: '#24364B',
    padding: 25,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 28,
  },
  category: {
    color: '#E7AD80',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 38,
  },
  bannerText: {
    color: '#D1D7DF',
    fontSize: 13,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#24364B',
    marginBottom: 15,
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E0DA',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 6,
    backgroundColor: '#ECE9E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  label: {
    fontSize: 12,
    color: '#777',
    marginBottom: 5,
  },
  value: {
    fontSize: 15,
    fontWeight: '500',
    color: '#24364B',
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 25,
    marginBottom: 20,
  },
  note: {
    flexDirection: 'row',
    backgroundColor: '#EFECE4',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: '#666',
    lineHeight: 19,
  },
  saveButton: {
    backgroundColor: '#24364B',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 17,
    borderRadius: 8,
    gap: 10,
    marginVertical: 12,
  },
  savedButton: {
    backgroundColor: '#E5E9E5',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  savedText: {
    color: '#24364B',
  },
});
