import HomeHeader from "@/components/HomeHeader";
import { globalStyles } from "@/styles/global";
import { Link } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={globalStyles.container}>
      {/* <Text>Home</Text> */}
      <HomeHeader />
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
          paddingTop: 270,
        }}
      >
        <Text style={globalStyles.Header}>
          Dolores Fitness & Athletics(DFA)
        </Text>
        <Text style={globalStyles.subtitle}>
          Your journey to fitness and health starts here.
        </Text>

        <View style={globalStyles.button}>
          <Link href="/signIn" style={globalStyles.buttonText}>
            Get Started
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
