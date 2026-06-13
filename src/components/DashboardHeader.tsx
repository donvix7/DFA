import { Text, TouchableOpacity, View } from "react-native";
import { MaterialIcon } from "./MaterialIcons";

export default function DashboardHeader() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: "#121509",
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255, 255, 255, 0.03)",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            overflow: "hidden",
            borderWidth: 1.5,
            borderColor: "#444934",
          }}
        ></View>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "800",
            color: "#c6f333",
            letterSpacing: -0.5,
          }}
        >
          FORGE
        </Text>
      </View>
      <TouchableOpacity activeOpacity={0.7}>
        <MaterialIcon name="notifications" size={24} color="#c4c9ae" />
      </TouchableOpacity>
    </View>
  );
}
