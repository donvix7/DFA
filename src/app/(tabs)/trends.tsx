import { GlassCard } from "@/components/GlassCard";
import { MaterialIcon } from "@/components/MaterialIcons";
import { ProgressBar } from "@/components/ProgressBar";
import { globalStyles } from "@/styles/global";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Trends() {
  const [activeTab, setActiveTab] = useState("trends");
  const [waterIntake, setWaterIntake] = useState(2.2);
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

  // Stats State
  const [streak, setStreak] = useState(14);
  const [steps, setSteps] = useState(8432);
  const [calories, setCalories] = useState(1240);
  const [activeMinutes, setActiveMinutes] = useState(45);
  const stepsGoal = 10000;
  const stepsProgress = Math.min((steps / stepsGoal) * 100, 100);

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

  // Workout routines for the Library Tab

  return (
    <ScrollView style={globalStyles.container}>
      {/* TRENDS TAB VIEW */}
      <View>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#ffffff",
            marginBottom: 4,
          }}
        >
          Performance Trends
        </Text>
        <Text style={{ fontSize: 16, color: "#c4c9ae", marginBottom: 24 }}>
          Analyze your weekly metrics
        </Text>

        {/* Steps Chart Card */}
        <GlassCard style={{ padding: 20, marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "800",
              color: "#c4c9ae",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            WEEKLY STEPS
          </Text>

          {/* Horizontal Bar Chart representation */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
              height: 140,
              paddingHorizontal: 10,
            }}
          >
            {[
              { day: "M", val: 7800, max: 10000 },
              { day: "T", val: 9200, max: 10000 },
              { day: "W", val: 10500, max: 10000 },
              { day: "T", val: 6400, max: 10000 },
              { day: "F", val: 8432, max: 10000 }, // Current day
              { day: "S", val: 0, max: 10000 },
              { day: "S", val: 0, max: 10000 },
            ].map((item, index) => {
              const heightPercent =
                item.val > 0 ? Math.min((item.val / item.max) * 100, 100) : 4;
              const isToday = index === 4;
              return (
                <View key={index} style={{ alignItems: "center", flex: 1 }}>
                  <View
                    style={{
                      height: 100,
                      width: 14,
                      backgroundColor: "#282b1f",
                      borderRadius: 10,
                      justifyContent: "flex-end",
                      overflow: "hidden",
                    }}
                  >
                    <View
                      style={{
                        height: `${heightPercent}%`,
                        width: "100%",
                        backgroundColor: isToday ? "#c6f333" : "#a3cf02",
                        opacity: isToday ? 1 : 0.6,
                        borderRadius: 10,
                      }}
                    />
                  </View>
                  <Text
                    style={{
                      color: isToday ? "#c6f333" : "#c4c9ae",
                      fontSize: 12,
                      fontWeight: "700",
                      marginTop: 8,
                    }}
                  >
                    {item.day}
                  </Text>
                </View>
              );
            })}
          </View>
        </GlassCard>

        {/* Water Intake Tracker Card */}
        <GlassCard style={{ padding: 20, marginBottom: 20 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "800",
                  color: "#c4c9ae",
                  textTransform: "uppercase",
                }}
              >
                WATER INTAKE
              </Text>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "800",
                  color: "#ffffff",
                  marginTop: 2,
                }}
              >
                {waterIntake.toFixed(1)}L{" "}
                <Text
                  style={{
                    fontSize: 16,
                    color: "#c4c9ae",
                    fontWeight: "normal",
                  }}
                >
                  / 3.0L
                </Text>
              </Text>
            </View>
            <TouchableOpacity
              onPress={() =>
                setWaterIntake((prev) => Math.min(prev + 0.25, 5.0))
              }
              style={{
                backgroundColor: "#282b1f",
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 8,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <MaterialIcon name="water" size={16} color="#c6f333" />
              <Text style={{ color: "#c6f333", fontWeight: "800" }}>
                +250ML
              </Text>
            </TouchableOpacity>
          </View>
          <ProgressBar
            progress={Math.min((waterIntake / 3.0) * 100, 100)}
            color="#c6f333"
          />
        </GlassCard>

        {/* Other metrics */}
        <View style={{ flexDirection: "row", gap: 16 }}>
          <GlassCard style={{ flex: 1, padding: 16 }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "800",
                color: "#c4c9ae",
                textTransform: "uppercase",
              }}
            >
              AVG SLEEP
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "800",
                color: "#ffffff",
                marginTop: 6,
              }}
            >
              7h 45m
            </Text>
            <Text style={{ fontSize: 12, color: "#a3cf02", marginTop: 4 }}>
              Quality: Optimal
            </Text>
          </GlassCard>

          <GlassCard style={{ flex: 1, padding: 16 }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "800",
                color: "#c4c9ae",
                textTransform: "uppercase",
              }}
            >
              RECOVERY SCORE
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "800",
                color: "#ffffff",
                marginTop: 6,
              }}
            >
              88%
            </Text>
            <Text style={{ fontSize: 12, color: "#c6f333", marginTop: 4 }}>
              Ready to train
            </Text>
          </GlassCard>
        </View>
      </View>
    </ScrollView>
  );
}
