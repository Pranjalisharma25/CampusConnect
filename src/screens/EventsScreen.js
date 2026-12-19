
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import events from '../data/events';

const categories = [
  'All',
  'Technical',
  'Cultural',
  'Sports',
  'Workshop',
];

export default function EventsScreen({
  navigation,
  bookmarks,
  toggleBookmark,
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === 'All' || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Campus events</Text>
      <Text style={styles.subtitle}>
        Find something you'd like to be part of.
      </Text>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={21} color="#777" />

        <TextInput
          style={styles.searchInput}
          placeholder="Search events..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color="#777" />
          </TouchableOpacity>
        )}
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.filter,
                category === item && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  category === item && styles.activeFilterText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Text style={styles.resultCount}>
        {filteredEvents.length} events found
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredEvents.map((event) => {
          const isSaved = bookmarks.some(
            (item) => item.id === event.id
          );

          return (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.category}>
                  {event.category}
                </Text>

                <TouchableOpacity
                  onPress={() => toggleBookmark(event)}
                >
                  <Ionicons
                    name={isSaved ? 'bookmark' : 'bookmark-outline'}
                    size={23}
                    color="#24364B"
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('EventDetails', { event })
                }
              >
                <Text style={styles.eventTitle}>
                  {event.title}
                </Text>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color="#777"
                  />
                  <Text style={styles.info}>{event.date}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="location-outline"
                    size={16}
                    color="#777"
                  />
                  <Text style={styles.info}>{event.venue}</Text>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.organizer}>
                    {event.organizer}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={19}
                    color="#24364B"
                  />
                </View>
              </TouchableOpacity>
            </View>
          );
        })}

        {filteredEvents.length === 0 && (
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={42}
              color="#999"
            />
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptyText}>
              Try a different search or category.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
    paddingHorizontal: 22,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#24364B',
    marginTop: 24,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 7,
    marginBottom: 24,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDAD3',
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 49,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#24364B',
    marginLeft: 10,
  },
  filters: {
    gap: 8,
    paddingVertical: 20,
  },
  filter: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: '#DDDAD3',
    borderRadius: 6,
  },
  activeFilter: {
    backgroundColor: '#24364B',
    borderColor: '#24364B',
  },
  filterText: {
    color: '#666',
    fontSize: 13,
  },
  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  resultCount: {
    color: '#777',
    fontSize: 12,
    marginBottom: 15,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E0DA',
    borderRadius: 9,
    padding: 18,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: '#C77B45',
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#24364B',
    marginTop: 10,
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
    gap: 8,
  },
  info: {
    fontSize: 13,
    color: '#666',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EEECE7',
    paddingTop: 13,
    marginTop: 10,
    gap: 10,
  },
  organizer: {
    flex: 1,
    fontSize: 12,
    color: '#777',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#24364B',
    marginTop: 15,
  },
  emptyText: {
    color: '#777',
    fontSize: 13,
    marginTop: 8,
  },
});
