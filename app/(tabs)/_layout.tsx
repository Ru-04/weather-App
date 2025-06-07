import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Image } from 'react-native';

// Optional: define tab bar gradient colors for light and dark mode
const tabBarGradients = {
  light: ['#fceabb', '#f8b500'],  // Sunny bright gradient like Clear weather
  dark: ['#141E30', '#243B55'],   // Dark blue gradient like Thunderstorm or Night
};

function TabBarGradientBackground() {
  const colorScheme = useColorScheme() ?? 'light';
  // Cast to tuple to fix TS error
  const colors = tabBarGradients[colorScheme] as [string, string];

  return (
    <LinearGradient
      colors={colors}
      style={{ flex: 1 }}
      start={[0, 0]}
      end={[1, 0]}
    />
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        tabBarInactiveTintColor: colorScheme === 'dark' ? '#bbb' : '#555',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarGradientBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            backgroundColor: 'transparent',  // Let gradient show through
            borderTopWidth: 0,
            elevation: 0,
          },
          default: {
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            elevation: 0,
          },
        }),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
  name="Search"
  options={{
    title: 'Search',
    tabBarIcon: ({ color }) => (

      <Image
        source={require('../../assets/images/search.png')} // adjust path as needed
        style={{ width: 28, height: 28, tintColor: color }}
        resizeMode="contain"
      />
    ),
  }}
/>
    </Tabs>
  );
}
