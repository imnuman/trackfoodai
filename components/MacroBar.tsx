import { View, Text } from "react-native";

interface MacroBarProps {
  label: string;
  current: number;
  goal: number;
  unit?: string;
  color: string;
}

export function MacroBar({ label, current, goal, unit = "g", color }: MacroBarProps) {
  const progress = Math.min(current / Math.max(goal, 1), 1);

  return (
    <View className="mb-3">
      <View className="flex-row justify-between mb-1">
        <Text className="text-sm font-medium text-text-primary">{label}</Text>
        <Text className="text-sm text-text-secondary">
          {Math.round(current)}/{goal}{unit}
        </Text>
      </View>
      <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{ width: `${progress * 100}%`, backgroundColor: color }}
        />
      </View>
    </View>
  );
}
