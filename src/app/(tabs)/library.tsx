import { GlassCard } from "@/components/GlassCard";
import { MaterialIcon } from "@/components/MaterialIcons";
import WorkoutList from "@/components/WorkoutList";
import { saveActiveWorkouts } from "@/lib/actions";
import { getWorkouts } from "@/lib/service";
import { globalStyles } from "@/styles/global";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TextInput, View } from "react-native";

export default function Library() {
  const [activeWorkoutName, setActiveWorkoutName] = useState("");
  const [activeWorkoutImage, setActiveWorkoutImage] = useState("");
  const [workoutSeconds, setWorkoutSeconds] = useState(0);
  const [workoutCalories, setWorkoutCalories] = useState(0);
  const [workoutActive, setWorkoutActive] = useState(false);
  const [workoutPaused, setWorkoutPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [workouts, setWorkouts] = useState([]);

  const startWorkout = (name: string, imageUri: string) => {
    setWorkoutActive(true);
    setWorkoutPaused(false);
    router.push(`/active?name=${name}`);
  };
  const addWorkoutToActivity = async (item: any) => {
    const res = await saveActiveWorkouts(item);
    console.log(res);

    if (res) {
      Alert.alert("Workout saved to activity");
    } else {
      Alert.alert("Failed to save workout to activity");
    }
  };

  const loadWorkouts = async () => {
    const fetchedWorkouts = await getWorkouts();
    if (fetchedWorkouts) {
      setWorkouts(fetchedWorkouts);
    } else {
      return (
        <View>
          <Text>No workouts available</Text>
        </View>
      );
    }
  };
  useEffect(() => {
    loadWorkouts();
  }, []);
  return (
    <ScrollView style={globalStyles.container}>
      {/* LIBRARY TAB VIEW */}
      <View>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#ffffff",
            marginBottom: 4,
          }}
        >
          Workout Library
        </Text>
        <Text style={{ fontSize: 16, color: "#c4c9ae", marginBottom: 20 }}>
          Select a routine to begin training
        </Text>

        {/* Search Bar */}
        <GlassCard
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            height: 52,
            marginBottom: 20,
          }}
        >
          <MaterialIcon name="search" size={20} color="#c4c9ae" />
          <TextInput
            placeholder="Search workouts, muscles, programs..."
            placeholderTextColor="#c4c9ae"
            style={{
              flex: 1,
              color: "#ffffff",
              marginLeft: 10,
              fontSize: 16,
            }}
          />
        </GlassCard>

        {/* Workout List */}
        <WorkoutList
          workouts={workouts}
          addWorkoutToActivity={addWorkoutToActivity}
        />
      </View>
    </ScrollView>
  );
}
