import { Tabs } from 'expo-router';
import React from 'react';
import BottomTabBar from '@/components/BottomTabBar';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Wardrobe',
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scan',
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
        }}
      />
      <Tabs.Screen
        name="outfits"
        options={{
          title: 'Outfits',
        }}
      />
    </Tabs>
  );
}
