import { MaterialIcon } from "@/components/MaterialIcons";
import { Link } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { GlassCard } from "./GlassCard";

export default function UpcommingList({
  workouts,
  startWorkout,
}: {
  workouts: any[];
  startWorkout: (title: string, image: string) => void;
}) {
  <View style={{ marginBottom: 20 }}>
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          color: "#ffffff",
        }}
      >
        Upcoming Workouts
      </Text>
      <TouchableOpacity onPress={() => {}}>
        <Link href="/library">
          <Text
            style={{
              fontSize: 12,
              fontWeight: "800",
              letterSpacing: 0.6,
              color: "#c6f333",
              textTransform: "uppercase",
            }}
          >
            VIEW ALL
          </Text>
        </Link>
      </TouchableOpacity>
    </View>

    <View style={{ gap: 12 }}>
      {workouts.slice(0, 2).map((item: any) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.7}
          onPress={() => startWorkout(item.title, item.image)}
        >
          <GlassCard
            style={{
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              gap: 14,
            }}
          >
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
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
                  gap: 10,
                  marginTop: 4,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <MaterialIcon name="schedule" size={14} color="#c4c9ae" />
                  <Text style={{ fontSize: 13, color: "#c4c9ae" }}>
                    {item.duration}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: "#333629",
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 4,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 9,
                      fontWeight: "800",
                      letterSpacing: 0.5,
                      color: "#c6f333",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.intensity}
                  </Text>
                </View>
              </View>
            </View>
            <MaterialIcon name="chevron_right" size={24} color="#c4c9ae" />
          </GlassCard>
        </TouchableOpacity>
      ))}
    </View>
  </View>;
}
