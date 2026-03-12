import { View, Text, ActivityIndicator } from "react-native";

interface LoadingOverlayProps {
  message?: string;
}

export function LoadingOverlay({ message = "Analyzing your meal..." }: LoadingOverlayProps) {
  return (
    <View className="absolute inset-0 bg-black/50 items-center justify-center z-50">
      <View className="bg-white rounded-2xl p-8 items-center mx-8">
        <ActivityIndicator size="large" color="#10B981" />
        <Text className="text-lg font-medium text-text-primary mt-4">{message}</Text>
        <Text className="text-sm text-text-secondary mt-2">This takes a few seconds</Text>
      </View>
    </View>
  );
}
