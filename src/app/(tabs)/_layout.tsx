import { MaterialIcon } from "@/components/MaterialIcons";
import { COLORS } from "@/styles/global";
import { Tabs } from "expo-router";

export default function TabLayout() {
  const color = "#e2e4d1";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.dark,
          borderTopColor: COLORS.primary,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.secondary,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: () => <MaterialIcon name="dashboard" size={32} />,
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: "Library",
          tabBarIcon: () => <MaterialIcon name="fitness_center" size={32} />,
        }}
      />

      <Tabs.Screen
        name="active"
        options={{
          title: "Workouts",
          tabBarIcon: () => <MaterialIcon name="play_circle" size={32} />,
        }}
      />
      <Tabs.Screen
        name="trends"
        options={{
          title: "Analytics",
          tabBarIcon: () => <MaterialIcon name="insights" size={32} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: () => <MaterialIcon name="person" size={32} />,
        }}
      />
    </Tabs>
  );
}
