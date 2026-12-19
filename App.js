
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import EventsScreen from './src/screens/EventsScreen';
import BookmarksScreen from './src/screens/BookmarksScreen';
import AnnouncementsScreen from './src/screens/AnnouncementsScreen';
import EventDetailsScreen from './src/screens/EventDetailsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const COLORS = {
  navy: '#24364B',
  orange: '#C77B45',
  background: '#F7F6F2',
  muted: '#8A8D91',
};

function MainTabs({ bookmarks, toggleBookmark }) {
  const tabScreens = [
    {
      name: 'Home',
      component: HomeScreen,
      icon: 'home-outline',
      activeIcon: 'home',
    },
    {
      name: 'Events',
      component: EventsScreen,
      icon: 'calendar-outline',
      activeIcon: 'calendar',
    },
    {
      name: 'Saved',
      component: BookmarksScreen,
      icon: 'bookmark-outline',
      activeIcon: 'bookmark',
    },
    {
      name: 'Notices',
      component: AnnouncementsScreen,
      icon: 'notifications-outline',
      activeIcon: 'notifications',
    },
  ];

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.navy,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EAE8E2',
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      {tabScreens.map((screen) => (
        <Tab.Screen
          key={screen.name}
          name={screen.name}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? screen.activeIcon : screen.icon}
                size={size}
                color={color}
              />
            ),
          }}
        >
          {(props) => (
            <screen.component
              {...props}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
            />
          )}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  );
}


export default function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadBookmarks = async () => {
      try {
        const stored = await AsyncStorage.getItem(
          'campus_bookmarks'
        );

        if (stored !== null) {
          setBookmarks(JSON.parse(stored));
        }
      } catch (error) {
        console.log('Error loading bookmarks:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadBookmarks();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveBookmarks = async () => {
      try {
        await AsyncStorage.setItem(
          'campus_bookmarks',
          JSON.stringify(bookmarks)
        );
      } catch (error) {
        console.log('Error saving bookmarks:', error);
      }
    };

    saveBookmarks();
  }, [bookmarks, isLoaded]);


  const toggleBookmark = (event) => {
    setBookmarks((previous) =>
      previous.some((item) => item.id === event.id)
        ? previous.filter((item) => item.id !== event.id)
        : [...previous, event]
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main">
          {(props) => (
            <MainTabs
              {...props}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="EventDetails">
          {(props) => (
            <EventDetailsScreen
              {...props}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
