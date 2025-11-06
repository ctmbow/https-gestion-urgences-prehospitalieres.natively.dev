import React from 'react';
import { Platform } from 'react-native';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';
import { Stack } from 'expo-router';
import FloatingTabBar, { TabBarItem } from '@/components/FloatingTabBar';

export default function TabLayout() {
  // Define the tabs configuration
  const tabs: TabBarItem[] = [
    {
      name: '(home)',
      route: '/(tabs)/(home)/',
      icon: 'house.fill',
      label: 'Dashboard',
    },
    {
      name: 'tracking',
      route: '/(tabs)/tracking',
      icon: 'location.fill',
      label: 'Tracking',
    },
    {
      name: 'patients',
      route: '/(tabs)/patients',
      icon: 'person.2.fill',
      label: 'Patients',
    },
    {
      name: 'communication',
      route: '/(tabs)/communication',
      icon: 'message.fill',
      label: 'Messages',
    },
    {
      name: 'profile',
      route: '/(tabs)/profile',
      icon: 'person.fill',
      label: 'Profile',
    },
  ];

  // Use NativeTabs for iOS, custom FloatingTabBar for Android and Web
  if (Platform.OS === 'ios') {
    return (
      <NativeTabs>
        <NativeTabs.Trigger name="(home)">
          <Icon sf="house.fill" drawable="ic_home" />
          <Label>Dashboard</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="tracking">
          <Icon sf="location.fill" drawable="ic_tracking" />
          <Label>Tracking</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="patients">
          <Icon sf="person.2.fill" drawable="ic_patients" />
          <Label>Patients</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="communication">
          <Icon sf="message.fill" drawable="ic_messages" />
          <Label>Messages</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="profile">
          <Icon sf="person.fill" drawable="ic_profile" />
          <Label>Profile</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    );
  }

  // For Android and Web, use Stack navigation with custom floating tab bar
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'none', // Remove fade animation to prevent black screen flash
        }}
      >
        <Stack.Screen name="(home)" />
        <Stack.Screen name="tracking" />
        <Stack.Screen name="patients" />
        <Stack.Screen name="communication" />
        <Stack.Screen name="profile" />
      </Stack>
      <FloatingTabBar tabs={tabs} />
    </>
  );
}
