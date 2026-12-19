
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const announcements = [
  {
    id: '1',
    title: 'TechFest registrations open',
    date: '19 December 2026',
    department: 'Computer Science Department',
    description:
      'Students interested in coding competitions and project exhibitions can register with their department coordinator.',
    important: true,
  },
  {
    id: '2',
    title: 'Library timing update',
    date: '18 December 2026',
    department: 'Central Library',
    description:
      'The college library will remain open from 9 AM to 6 PM on working days.',
    important: false,
  },
  {
    id: '3',
    title: 'Sports tournament registrations',
    date: '17 December 2026',
    department: 'Sports Committee',
    description:
      'Students interested in the inter-department football tournament should submit their names to the sports coordinator.',
    important: false,
  },
  {
    id: '4',
    title: 'Winter break notice',
    date: '16 December 2026',
    department: 'College Administration',
    description:
      'Students are advised to complete pending assignments and check with their departments regarding the winter break schedule.',
    important: true,
  },
];

export default function AnnouncementsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Campus notices</Text>

      <Text style={styles.subtitle}>
        Updates from around the college.
      </Text>

      <View style={styles.noticeBoard}>
        <Ionicons
          name="megaphone-outline"
          size={25}
          color="#24364B"
        />

        <View style={styles.boardContent}>
          <Text style={styles.boardTitle}>Notice board</Text>
          <Text style={styles.boardText}>
            {announcements.length} recent announcements
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Latest updates</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {announcements.map((notice) => (
          <View key={notice.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.date}>{notice.date}</Text>

              {notice.important && (
                <View style={styles.importantTag}>
                  <Text style={styles.importantText}>
                    Important
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.title}>{notice.title}</Text>

            <Text style={styles.description}>
              {notice.description}
            </Text>

            <View style={styles.cardFooter}>
              <Ionicons
                name="business-outline"
                size={16}
                color="#777"
              />

              <Text style={styles.department}>
                {notice.department}
              </Text>
            </View>
          </View>
        ))}

        <Text style={styles.footer}>
          You're all caught up.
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
  noticeBoard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECE9E1',
    padding: 18,
    borderRadius: 8,
    gap: 15,
    marginBottom: 28,
  },
  boardContent: {
    flex: 1,
  },
  boardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#24364B',
  },
  boardText: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#24364B',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E0DA',
    borderRadius: 8,
    padding: 18,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 11,
    color: '#777',
  },
  importantTag: {
    backgroundColor: '#F5E6D9',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 4,
  },
  importantText: {
    fontSize: 10,
    color: '#A65D2E',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#24364B',
    marginTop: 13,
    marginBottom: 10,
  },
  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 21,
    marginBottom: 15,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEECE7',
    paddingTop: 12,
    gap: 8,
  },
  department: {
    flex: 1,
    fontSize: 12,
    color: '#777',
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    paddingVertical: 20,
  },
});
