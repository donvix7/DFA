import { GlassCard } from "@/components/GlassCard";
import { MaterialIcon } from "@/components/MaterialIcons";
import { getActiveWorkouts } from "@/lib/service";
import { globalStyles } from "@/styles/global";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ActiveWorkout() {
  /*const workouts = [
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
  ];*/

  // Stats State
  const [streak, setStreak] = useState(0);
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [activeMinutes, setActiveMinutes] = useState(0);
  const stepsGoal = 10000;
  const stepsProgress = Math.min((steps / stepsGoal) * 100, 100);
  const [workouts, setWorkouts] = useState([]);

  const loadActiveWorkouts = async () => {
    const activeWorkouts = await getActiveWorkouts();
    console.log(activeWorkouts);
    if (activeWorkouts) {
      setWorkouts(activeWorkouts);
    } else {
      setWorkouts([]);
    }
  };
  useEffect(() => {
    loadActiveWorkouts();
  }, []);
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

  // Pulsating heart animation state
  const pulseAnim = useRef(new Animated.Value(1)).current;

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

  const finishWorkout = () => {
    setWorkoutActive(false);
    // Add workout stats to daily summary
    setSteps((prev) => prev + Math.floor(workoutSeconds * 1.5)); // step estimate
    setCalories((prev) => prev + workoutCalories);
    setActiveMinutes((prev) => prev + Math.ceil(workoutSeconds / 60));
    setStreak((prev) => prev + (streak === 14 ? 1 : 0)); // simple day milestone
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* ACTIVE WORKOUT TAB VIEW */}
      <View>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#ffffff",
            marginBottom: 4,
          }}
        >
          Workout Tracker
        </Text>

        {!workoutActive ? (
          // State: No active workout
          <GlassCard
            style={{
              padding: 32,
              alignItems: "center",
              justifyContent: "center",
              minHeight: 300,
              marginTop: 10,
            }}
          >
            <MaterialIcon name="play_circle" size={64} color="#c6f333" />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#ffffff",
                marginTop: 16,
              }}
            >
              No Active Session
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#c4c9ae",
                textAlign: "center",
                marginTop: 8,
                paddingHorizontal: 20,
              }}
            >
              Select a routine from the Library or start a quick workout.
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                startWorkout(
                  "Full Body Strength",
                  workouts[0]?.image || "empty.jpeg",
                )
              }
              style={{
                marginTop: 24,
                backgroundColor: "#333629",
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "#c6f333", fontWeight: "800" }}>
                START QUICK WORKOUT
              </Text>
            </TouchableOpacity>
          </GlassCard>
        ) : (
          // State: Workout is currently active
          <View style={{ marginTop: 10 }}>
            {/* Workout Info Header */}
            <GlassCard
              style={{
                padding: 20,
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <Image
                source={{ uri: activeWorkoutImage }}
                style={{ width: 60, height: 60, borderRadius: 8 }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "800",
                    color: "#c6f333",
                    textTransform: "uppercase",
                  }}
                >
                  ACTIVE ROUTINE
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "700",
                    color: "#ffffff",
                    marginTop: 2,
                  }}
                >
                  {activeWorkoutName}
                </Text>
              </View>
            </GlassCard>

            {/* Timer & Pulsating HR Card */}
            <View style={{ flexDirection: "row", gap: 16, marginBottom: 20 }}>
              {/* Timer Card */}
              <GlassCard
                style={{
                  flex: 1.2,
                  padding: 24,
                  alignItems: "center",
                  justifyContent: "center",
                  height: 160,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "800",
                    color: "#c4c9ae",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  DURATION
                </Text>
                <Text
                  style={{
                    fontSize: 36,
                    fontWeight: "800",
                    color: "#ffffff",
                    fontFamily: "Courier",
                  }}
                >
                  {formatTime(workoutSeconds)}
                </Text>
                <Text style={{ fontSize: 12, color: "#c4c9ae", marginTop: 6 }}>
                  {workoutPaused ? "PAUSED" : "TRACKING TIME"}
                </Text>
              </GlassCard>

              {/* Heart Rate Card */}
              <GlassCard
                style={{
                  flex: 1,
                  padding: 24,
                  alignItems: "center",
                  justifyContent: "center",
                  height: 160,
                }}
              >
                <Animated.View
                  style={{
                    transform: [{ scale: pulseAnim }],
                    marginBottom: 6,
                  }}
                >
                  <MaterialIcon name="heart" size={32} color="#ff3b30" />
                </Animated.View>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "800",
                    color: "#ffffff",
                  }}
                >
                  {workoutPaused
                    ? "--"
                    : Math.floor(130 + Math.sin(workoutSeconds / 5) * 5)}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: "800",
                    color: "#c4c9ae",
                    textTransform: "uppercase",
                  }}
                >
                  LIVE BPM
                </Text>
              </GlassCard>
            </View>

            {/* Calories Burned Bento Item */}
            <GlassCard
              style={{
                padding: 24,
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "800",
                  color: "#c4c9ae",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                CALORIES BURNED
              </Text>
              <Text
                style={{
                  fontSize: 44,
                  fontWeight: "800",
                  color: "#c6f333",
                }}
              >
                {workoutCalories}{" "}
                <Text style={{ fontSize: 20, color: "#ffffff" }}>KCAL</Text>
              </Text>
            </GlassCard>

            {/* Exercise checklist / progress details */}
            <GlassCard style={{ padding: 20, marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "800",
                  color: "#c6f333",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                UPCOMING MOVEMENTS
              </Text>
              <View style={{ gap: 12 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "#c6f333",
                    }}
                  />
                  <Text
                    style={{
                      color: "#ffffff",
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    Squats{" "}
                    <Text style={{ color: "#c4c9ae", fontWeight: "normal" }}>
                      (3 sets x 10 reps)
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "#444934",
                    }}
                  />
                  <Text style={{ color: "#c4c9ae", fontSize: 16 }}>
                    Barbell Bench Press{" "}
                    <Text style={{ color: "rgba(196, 201, 174, 0.6)" }}>
                      (4 sets x 8 reps)
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "#444934",
                    }}
                  />
                  <Text style={{ color: "#c4c9ae", fontSize: 16 }}>
                    Dumbbell Bicep Curls{" "}
                    <Text style={{ color: "rgba(196, 201, 174, 0.6)" }}>
                      (3 sets x 12 reps)
                    </Text>
                  </Text>
                </View>
              </View>
            </GlassCard>

            {/* Controls */}
            <View style={{ flexDirection: "row", gap: 16 }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setWorkoutPaused(!workoutPaused)}
                style={{
                  flex: 1,
                  backgroundColor: "#333629",
                  paddingVertical: 18,
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  gap: 8,
                }}
              >
                <MaterialIcon
                  name={workoutPaused ? "play" : "pause"}
                  size={20}
                  color="#c6f333"
                />
                <Text
                  style={{
                    color: "#c6f333",
                    fontWeight: "800",
                    fontSize: 16,
                  }}
                >
                  {workoutPaused ? "RESUME" : "PAUSE"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={finishWorkout}
                style={{
                  flex: 1,
                  backgroundColor: "#ff3b30",
                  paddingVertical: 18,
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  gap: 8,
                }}
              >
                <MaterialIcon name="stop" size={20} color="#ffffff" />
                <Text
                  style={{
                    color: "#ffffff",
                    fontWeight: "800",
                    fontSize: 16,
                  }}
                >
                  FINISH
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
