import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { colors } from "@/constants/theme";

const icons = {
  home: "navigate-circle",
  navigation: "map",
  "active-ride": "person-circle",
  earnings: "wallet",
  profile: "speedometer"
} as const;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          height: 78,
          paddingTop: 8,
          paddingBottom: 14,
          backgroundColor: "#080B11",
          borderTopColor: colors.border
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700"
        },
        tabBarIcon: ({ color, size }) => {
          const name = icons[route.name as keyof typeof icons] ?? "ellipse";
          return <Ionicons name={name} size={size} color={color} />;
        }
      })}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="navigation" options={{ title: "Route" }} />
      <Tabs.Screen name="active-ride" options={{ title: "Ride" }} />
      <Tabs.Screen name="earnings" options={{ title: "Earn" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      <Tabs.Screen name="ride-summary" options={{ href: null }} />
      <Tabs.Screen name="chat" options={{ href: null }} />
    </Tabs>
  );
}
