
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

export default function BookmarksScreen({
  navigation,
  bookmarks,
  toggleBookmark,
}) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Saved events</Text>

      <Text style={styles.subtitle}>
        Keep track of events you're interested in.
      </Text>

      {bookmarks.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="bookmark-outline"
            size={55}
            color="#A5A5A5"
          />

          <Text style={styles.emptyTitle}>
            Nothing saved yet
          </Text>

          <Text style={styles.emptyText}>
            Bookmark events you like and find them here later.
          </Text>

          <TouchableOpacity
            style={styles.exploreButton}
            onPress={() => navigation.navigate('Events')}
          >
            <Text style={styles.buttonText}>
              Explore events
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.count}>
            {bookmarks.length} saved {bookmarks.length === 1 ? 'event' : 'events'}
          </Text>

          {bookmarks.map((event) => (
            <View key={event.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.category}>
                  {event.category}
                </Text>

                <TouchableOpacity
                  onPress={() => toggleBookmark(event)}
                >
                  <Ionicons
                    name="bookmark"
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
                <Text style={styles.title}>
                  {event.title}
                </Text>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color="#777"
                  />
                  <Text style={styles.info}>
                    {event.date}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="location-outline"
                    size={16}
                    color="#777"
                  />
                  <Text style={styles.info}>
                    {event.venue}
                  </Text>
                </View>

                <View style={styles.footer}>
                  <Text style={styles.details}>
                    View event details
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="#24364B"
                  />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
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
    marginTop: 8,
    marginBottom: 25,
  },
  count: {
    fontSize: 13,
    color: '#777',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E0DA',
    borderRadius: 9,
    padding: 18,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    color: '#C77B45',
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#24364B',
    marginTop: 12,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  info: {
    fontSize: 13,
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEECE7',
    paddingTop: 13,
    marginTop: 10,
  },
  details: {
    fontSize: 13,
    color: '#24364B',
    fontWeight: '500',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#24364B',
    marginTop: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  exploreButton: {
    backgroundColor: '#24364B',
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 7,
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
