import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
interface ProgressBarProps {
  progress: number;
  color?: string;
}

// safe Icon component using native expo-symbols or unicode emojis as fallbacks

// Animated progress bar component
export const ProgressBar = ({
  progress,
  color = "#c6f333",
}: ProgressBarProps) => {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: progress,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <View
      style={{
        height: 8,
        backgroundColor: "#333629",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          width: widthAnim.interpolate({
            inputRange: [0, 100],
            outputRange: ["0%", "100%"],
          }),
          height: "100%",
          backgroundColor: color,
          borderRadius: 4,
        }}
      />
    </View>
  );
};
