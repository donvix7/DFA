import { SymbolView } from "expo-symbols";
import { Text } from "react-native";
import { symbolMapping } from "./SymbolMapping";

interface MaterialIconProps {
  name: string;
  size?: number;
  color?: string;
}
export const MaterialIcon = ({
  name,
  size = 24,
  color = "#e2e4d1",
}: MaterialIconProps) => {
  const mapping = symbolMapping[name];
  if (!mapping) {
    return <Text style={{ fontSize: size, color }}>❓</Text>;
  }

  try {
    return (
      <SymbolView
        name={
          {
            ios: mapping.ios,
            android: mapping.android,
            web: mapping.web,
          } as any
        }
        size={size}
        tintColor={color}
      />
    );
  } catch (e) {
    return <Text style={{ fontSize: size, color }}>{mapping.emoji}</Text>;
  }
};
