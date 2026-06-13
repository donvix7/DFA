import { GlassCard } from "@/components/GlassCard";
import { MaterialIcon } from "@/components/MaterialIcons";
import { getProfile } from "@/lib/service";
import { globalStyles } from "@/styles/global";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const [profile, setProfile] = useState("User");
  const [streak, setStreak] = useState(0);
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [activeMinutes, setActiveMinutes] = useState(0);

  const handleFetchProfile = async () => {
    const profile = await getProfile();
    console.log("profile", profile);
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
  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#ffffff",
            marginBottom: 4,
          }}
        >
          Profile
        </Text>
        <Text style={{ fontSize: 16, color: "#c4c9ae", marginBottom: 24 }}>
          Manage your settings & stats
        </Text>

        {/* Profile Card */}
        <GlassCard
          style={{ padding: 24, alignItems: "center", marginBottom: 24 }}
        >
          <View style={{ position: "relative" }}>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0NARhWBL2uX726hojBWZZyH5fuVsM-gDZhhXHY3mYGzykdwb3IxDeEQDwNS6pNXnjc7JW8_U7ZeDx3dx8NfuoAKmiFKgNan0Q-J8Imn9KFf3vYSkltcD6OwAyYJEdRdR1hpiAHGFpA8D5NwKQuzbgJ8Hx6exNeniBiITseKH-Z0yv_Ju32_6ZaHdoR9nxac0_QDQjwk9hoAXSXBPNikfSIgoOSYRVUi7s_lESaZeURrfbIujNQs-Bb72kYbPj_2eZEYxE8u3RE-Nv",
              }}
              style={{
                width: 90,
                height: 90,
                borderRadius: 45,
                borderWidth: 2.5,
                borderColor: "#c6f333",
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#c6f333",
                width: 24,
                height: 24,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MaterialIcon name="settings" size={14} color="#161e00" />
            </View>
          </View>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: "#ffffff",
              marginTop: 14,
            }}
          >
            {profile.name || "User"}
          </Text>
          <Text style={{ fontSize: 13, color: "#c4c9ae", marginTop: 4 }}>
            Forge Pro Member
          </Text>
        </GlassCard>

        {/* Bio Metric stats */}
        <View style={{ flexDirection: "row", gap: 12, marginBottom: 24 }}>
          <GlassCard style={{ flex: 1, padding: 12, alignItems: "center" }}>
            <Text
              style={{
                color: "#c4c9ae",
                fontSize: 11,
                fontWeight: "700",
              }}
            >
              WEIGHT
            </Text>
            <Text
              style={{
                color: "#ffffff",
                fontSize: 16,
                fontWeight: "700",
                marginTop: 4,
              }}
            >
              {profile.weight || "0"}
            </Text>
          </GlassCard>
          <GlassCard style={{ flex: 1, padding: 12, alignItems: "center" }}>
            <Text
              style={{
                color: "#c4c9ae",
                fontSize: 11,
                fontWeight: "700",
              }}
            >
              HEIGHT
            </Text>
            <Text
              style={{
                color: "#ffffff",
                fontSize: 16,
                fontWeight: "700",
                marginTop: 4,
              }}
            >
              {profile.height || "0"}
            </Text>
          </GlassCard>
          <GlassCard style={{ flex: 1, padding: 12, alignItems: "center" }}>
            <Text
              style={{
                color: "#c4c9ae",
                fontSize: 11,
                fontWeight: "700",
              }}
            >
              AGE
            </Text>
            <Text
              style={{
                color: "#ffffff",
                fontSize: 16,
                fontWeight: "700",
                marginTop: 4,
              }}
            >
              {profile.age || "0"}
            </Text>
          </GlassCard>
        </View>

        {/* Settings list options */}
        <View style={{ gap: 12 }}>
          {[
            {
              title: "Account Settings",
              desc: "Personal info, login details",
            },
            {
              title: "Connected Devices",
              desc: "Apple Watch, Smart scales",
            },
            {
              title: "Notification Settings",
              desc: "Alarms, push alerts, reminders",
            },
            {
              title: "Privacy & Permissions",
              desc: "Sharing status, app visibility",
            },
          ].map((option, idx) => (
            <TouchableOpacity key={idx} activeOpacity={0.7}>
              <GlassCard
                style={{
                  padding: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: "#ffffff",
                    }}
                  >
                    {option.title}
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#c4c9ae",
                      marginTop: 2,
                    }}
                  >
                    {option.desc}
                  </Text>
                </View>
                <MaterialIcon name="chevron_right" size={20} color="#c4c9ae" />
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
