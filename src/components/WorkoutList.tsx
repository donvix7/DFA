import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { GlassCard } from "./GlassCard";
import { MaterialIcon } from "./MaterialIcons";

export default function WorkoutList({
  workouts,
  addWorkoutToActivity,
}: {
  workouts: any[];
  addWorkoutToActivity: (item: any) => void;
}) {
  return (
    <View style={{ gap: 16 }}>
      {workouts.map((item) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.8}
          onPress={() => addWorkoutToActivity(item)}
        >
          <GlassCard style={{ overflow: "hidden" }}>
            <View style={{ height: 140, position: "relative" }}>
              <Image
                source={{ uri: item.image }}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
              <LinearGradient
                colors={["transparent", "rgba(18, 21, 9, 0.95)"]}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 80,
                }}
              />
              <View
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  backgroundColor: "#c6f333",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "900",
                    color: "#161e00",
                    textTransform: "uppercase",
                  }}
                >
                  {item.tag}
                </Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: "#ffffff",
                }}
              >
                {item.title}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 8,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <MaterialIcon name="timer" size={16} color="#c6f333" />
                  <Text style={{ fontSize: 14, color: "#c4c9ae" }}>
                    {item.duration}
                  </Text>
                </View>
                <Text style={{ color: "rgba(255, 255, 255, 0.15)" }}>|</Text>
                <View
                  style={{
                    backgroundColor: "#282b1f",
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 4,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: "800",
                      color: "#c6f333",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.intensity}
                  </Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>
      ))}
    </View>
  );
}
