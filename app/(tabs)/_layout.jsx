import { Tabs } from 'expo-router';
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,//Milyen színű legyen az AKTÍV (kiválasztott) tab ikonja és felirata.
        //headerShown: true,
        headerShown: false,
        tabBarButton: HapticTab,
        //headerTitleAlign:'center'
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact Us',
          //tabBarIcon: ({ color }) => <IconSymbol size={28} name="quick-contacts-mail" color={color} />,
          tabBarIcon:({color})=><MaterialIcons name="quick-contacts-mail" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}
<MaterialIcons name="quick-contacts-mail" size={24} color="black" />