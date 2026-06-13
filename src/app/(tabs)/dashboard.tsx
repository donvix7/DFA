import { GlassCard } from "@/components/GlassCard";
import { MaterialIcon } from "@/components/MaterialIcons";
import { ProgressBar } from "@/components/ProgressBar";
import UpcommingList from "@/components/UpcommingList";
import { getProfile } from "@/lib/service";
import { globalStyles } from "@/styles/global";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Define symbol mapping for cross-platform Expo Symbols with emoji fallback

const workouts = [
  {
    id: "1",
    title: "Full Body Strength",
    duration: "60 mins",
    intensity: "High Intensity",
    tag: "Strength",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfBGWrevWuHNnhkbhW-g7NQ-yK6pTusHy6SmRl7YHHuwnI9XzqC2whxWZvQvPK2qrLhqHiVEeSBZmiPm-R6HJGK9uVJlSnRmSZiXfp4AViBPmNG8Tcgo1FjrEsPI34JcxCrapTRHMzdt_HXEVY7hpRyNHIyR5PVGTeZBfQwKVfLvedD76Lr_-zAYL-jimeZGhgdOmlE6_zplu5NVhT79fsALSMyUzNanvwsWg6txBOHDjEZesQC9-iz8wvFClBmQ9BSTFhpXmYNfe",
  },
  {
    id: "2",
    title: "Lactate Threshold Run",
    duration: "45 mins",
    intensity: "Endurance",
    tag: "Cardio",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8bcHtllqa822nwhQWX7CLvf2wHW9asNA-K-VE0edC2UUIN3YfjE8jqjHPJR0oUX9UeHx5cQafp-PofXEvNTqixAYBAj7nJKZVjXOFkDfIyFgWfISN-1WyLtoRdJ8L_MIunfPtN27vsaHNM7UXp9AFKz2A6E_q5C0GYhhTJRPYYw-_iQuuxZ9c2nmzbKO77HF54v4Ev_rexYLvuPJLt13CPtvnka5FfjS0z18usagUb9YyPXV1ZbIh4CiXQKV4wBf5BOE5gkqN2cPt",
  },
  {
    id: "3",
    title: "HIIT Cardio Blaster",
    duration: "30 mins",
    intensity: "Extreme",
    tag: "HIIT",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Yoga Flow & Recovery",
    duration: "40 mins",
    intensity: "Low Intensity",
    tag: "Mobility",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=300&auto=format&fit=crop",
  },
];

export default function Dashboard() {
  // Stats State
  const [streak, setStreak] = useState(14);
  const [steps, setSteps] = useState(8432);
  const [calories, setCalories] = useState(1240);
  const [activeMinutes, setActiveMinutes] = useState(45);
  const stepsGoal = 10000;
  const stepsProgress = Math.min((steps / stepsGoal) * 100, 100);
  const [profile, setProfile] = useState("user");
  // Active Workout State
  const [workoutActive, setWorkoutActive] = useState(false);
  const [workoutPaused, setWorkoutPaused] = useState(false);
  const [workoutSeconds, setWorkoutSeconds] = useState(0);
  const [workoutCalories, setWorkoutCalories] = useState(0);
  const [activeWorkoutName, setActiveWorkoutName] =
    useState("Full Body Strength");
  const [activeWorkoutImage, setActiveWorkoutImage] = useState(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCfBGWrevWuHNnhkbhW-g7NQ-yK6pTusHy6SmRl7YHHuwnI9XzqC2whxWZvQvPK2qrLhqHiVEeSBZmiPm-R6HJGK9uVJlSnRmSZiXfp4AViBPmNG8Tcgo1FjrEsPI34JcxCrapTRHMzdt_HXEVY7hpRyNHIyR5PVGTeZBfQwKVfLvedD76Lr_-zAYL-jimeZGhgdOmlE6_zplu5NVhT79fsALSMyUzNanvwsWg6txBOHDjEZesQC9-iz8wvFClBmQ9BSTFhpXmYNfe",
  );

  // Trends Tab State
  const [waterIntake, setWaterIntake] = useState(2.4);

  // Pulsating heart animation state
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const handleFetchProfile = async () => {
    const profile = await getProfile();
    if (profile) {
      setProfile(profile);
      setStreak(profile.streak || 0);
      setSteps(profile.steps || 0);
      setCalories(profile.calories || 0);
      setActiveMinutes(profile.activeMinutes || 0);
    }
  };
  useEffect(() => {
    handleFetchProfile();
  }, []);
  // Track workout time
  useEffect(() => {
    let interval: any;
    if (workoutActive && !workoutPaused) {
      interval = setInterval(() => {
        setWorkoutSeconds((prev) => prev + 1);
        setWorkoutCalories((prev) => prev + Math.floor(Math.random() * 2) + 1); // 1-2 kcal/sec
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [workoutActive, workoutPaused]);

  // Heart rate pulse animation loop
  useEffect(() => {
    let animation: Animated.CompositeAnimation;
    if (workoutActive && !workoutPaused) {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1.0,
            duration: 350,
            useNativeDriver: true,
          }),
        ]),
      );
      animation.start();
    } else {
      pulseAnim.setValue(1);
    }
    return () => animation?.stop();
  }, [workoutActive, workoutPaused]);

  const startWorkout = (name: string, imageUri: string) => {
    setActiveWorkoutName(name);
    setActiveWorkoutImage(imageUri);
    setWorkoutSeconds(0);
    setWorkoutCalories(0);
    setWorkoutActive(true);
    setWorkoutPaused(false);
  };

  // Workout routines for the Library Tab

  return (
    <ScrollView style={globalStyles.container}>
      <View>
        <View>
          <View
            style={{
              marginBottom: 28,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: "#ffffff",
                  letterSpacing: -0.5,
                }}
              >
                Hello, {profile.name || "User"}
              </Text>
              <Text style={{ fontSize: 16, color: "#c4c9ae", marginTop: 4 }}>
                Push your limits today.
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <MaterialIcon
                  name="local_fire_department"
                  size={26}
                  color="#c6f333"
                />
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "700",
                    color: "#ffffff",
                  }}
                >
                  {streak}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "800",
                  letterSpacing: 0.8,
                  color: "#c4c9ae",
                  textTransform: "uppercase",
                }}
              >
                DAY STREAK
              </Text>
            </View>
          </View>

          {/* Bento Grid: Daily Summary */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
              {/* Steps - Large Bento Item */}
              <GlassCard
                style={{
                  width: "100%",
                  padding: 24,
                  height: 180,
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <View style={{ zIndex: 10 }}>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "800",
                      letterSpacing: 1,
                      color: "#c4c9ae",
                      marginBottom: 4,
                      textTransform: "uppercase",
                    }}
                  >
                    DAILY STEPS
                  </Text>
                  <Text
                    style={{
                      fontSize: 44,
                      fontWeight: "800",
                      color: "#ffffff",
                      letterSpacing: -1,
                    }}
                  >
                    {steps.toLocaleString()}
                  </Text>
                  <Text
                    style={{ fontSize: 14, color: "#c4c9ae", marginTop: 2 }}
                  >
                    Goal: {stepsGoal.toLocaleString()}
                  </Text>
                </View>
                <View style={{ zIndex: 10 }}>
                  <ProgressBar progress={stepsProgress} color="#c6f333" />
                </View>
                <View
                  style={{
                    position: "absolute",
                    right: -20,
                    bottom: -20,
                    opacity: 0.08,
                  }}
                >
                  <MaterialIcon name="steps" size={130} color="#ffffff" />
                </View>
              </GlassCard>

              {/* Calories */}
              <GlassCard
                style={{
                  flex: 1,
                  padding: 20,
                  minHeight: 120,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MaterialIcon
                  name="energy_program_saving"
                  size={30}
                  color="#c6f333"
                />
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: "#ffffff",
                    marginTop: 8,
                  }}
                >
                  {calories}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: "800",
                    letterSpacing: 0.8,
                    color: "#c4c9ae",
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}
                >
                  KCAL
                </Text>
              </GlassCard>

              {/* Active Time */}
              <GlassCard
                style={{
                  flex: 1,
                  padding: 20,
                  minHeight: 120,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MaterialIcon name="timer" size={30} color="#c6f333" />
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: "#ffffff",
                    marginTop: 8,
                  }}
                >
                  {activeMinutes}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: "800",
                    letterSpacing: 0.8,
                    color: "#c4c9ae",
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}
                >
                  MINS
                </Text>
              </GlassCard>
            </View>
          </View>

          {/* Quick Start Button */}
          <View style={{ marginBottom: 28 }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                startWorkout("Full Body Strength", workouts[0].image)
              }
              style={{
                borderRadius: 12,
                overflow: "hidden",
                shadowColor: "#c6f333",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 10,
                elevation: 5,
              }}
            >
              <LinearGradient
                colors={["#c6f333", "#a3cf02"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  paddingVertical: 20,
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  gap: 10,
                }}
              >
                <MaterialIcon name="play_arrow" size={24} color="#161e00" />
                <Link href="../active" asChild>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "800",
                      color: "#161e00",
                      letterSpacing: 0.5,
                    }}
                  >
                    QUICK START WORKOUT
                  </Text>
                </Link>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Upcoming Schedule */}
          <UpcommingList workouts={workouts} startWorkout={startWorkout} />
        </View>
      </View>
    </ScrollView>
  );
}
