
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
import events from '../data/events';

export default function HomeScreen({ navigation }) {
  const featured = events[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.brand}>campusconnect.</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Notices')}
          >
            <Ionicons
              name="notifications-outline"
              size={25}
              color="#24364B"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.intro}>
          <Text style={styles.date}>YOUR CAMPUS, YOUR COMMUNITY</Text>
          <Text style={styles.heading}>Hello, Student!</Text>
          <Text style={styles.subtitle}>
            Here's what's happening around campus.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Featured event</Text>

        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate('EventDetails', { event: featured })
          }
        >
          <Text style={styles.tag}>TECHNICAL FESTIVAL</Text>
          <Text style={styles.featuredTitle}>
            {featured.title}
          </Text>
          <Text style={styles.featuredInfo}>
            {featured.date} · {featured.time}
          </Text>
          <Text style={styles.featuredInfo}>
            {featured.venue}
          </Text>

          <View style={styles.detailsButton}>
            <Text style={styles.buttonText}>View details</Text>
            <Ionicons
              name="arrow-forward"
              size={17}
              color="#24364B"
            />
          </View>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Coming up next</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Events')}
          >
            <Text style={styles.viewAll}>View all</Text>
          </TouchableOpacity>
        </View>

        {events.slice(1, 4).map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventRow}
            onPress={() =>
              navigation.navigate('EventDetails', { event })
            }
          >
            <View style={styles.dateBox}>
              <Text style={styles.day}>
                {event.date.split(' ')[0]}
              </Text>
              <Text style={styles.month}>DEC</Text>
            </View>

            <View style={styles.eventContent}>
              <Text style={styles.category}>
                {event.category}
              </Text>
              <Text style={styles.eventTitle}>
                {event.title}
              </Text>
              <Text style={styles.venue}>
                {event.venue}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color="#999"
            />
          </TouchableOpacity>
        ))}

        <Text style={styles.footer}>
          Stay involved. Make memories.
        </Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  brand: {
    fontSize: 23,
    fontWeight: '800',
    color: '#24364B',
    letterSpacing: -1,
  },
  intro: {
    marginTop: 18,
    marginBottom: 30,
  },
  date: {
    fontSize: 10,
    letterSpacing: 1.4,
    color: '#C77B45',
    fontWeight: '700',
    marginBottom: 10,
  },
  heading: {
    fontSize: 32,
    fontWeight: '700',
    color: '#24364B',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#24364B',
  },
  featuredCard: {
    backgroundColor: '#24364B',
    borderRadius: 12,
    padding: 23,
    marginTop: 14,
    marginBottom: 30,
  },
  tag: {
    color: '#E7AD80',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 18,
  },
  featuredTitle: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 14,
  },
  featuredInfo: {
    color: '#D1D7DF',
    fontSize: 13,
    marginBottom: 6,
  },
  detailsButton: {
    backgroundColor: '#F7F6F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 6,
    marginTop: 20,
    gap: 15,
  },
  buttonText: {
    color: '#24364B',
    fontWeight: '600',
    fontSize: 13,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAll: {
    color: '#C77B45',
    fontSize: 13,
    fontWeight: '600',
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E0DA',
  },
  dateBox: {
    backgroundColor: '#ECE9E1',
    width: 55,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  day: {
    fontSize: 24,
    fontWeight: '700',
    color: '#24364B',
  },
  month: {
    fontSize: 11,
    color: '#777',
    marginTop: 2,
  },
  eventContent: {
    flex: 1,
    marginLeft: 15,
  },
  category: {
    fontSize: 11,
    color: '#C77B45',
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#24364B',
  },
  venue: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    paddingVertical: 28,
  },
});
