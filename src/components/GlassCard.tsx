import { StyleProp, View, type ViewStyle } from "react-native";
export interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
export const GlassCard = ({ children, style, ...props }: GlassCardProps) => (
  <View
    style={[
      {
        backgroundColor: "#1C1C1E",
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.05)",
        borderRadius: 12,
      },
      style,
    ]}
    {...props}
  >
    {children}
  </View>
);
