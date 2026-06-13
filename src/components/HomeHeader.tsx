import { globalStyles } from "@/styles/global";
import { Text, View } from "react-native";

export default function HomeHeader() {
  const currentDate = new Date().toDateString();

  return (
    <View style={globalStyles.Header}>
      <Text style={globalStyles.date}>{currentDate}</Text>
    </View>
  );
}
