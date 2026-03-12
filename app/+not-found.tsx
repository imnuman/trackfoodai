import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function NotFound() {
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg text-text-secondary">Page not found</Text>
      <TouchableOpacity className="mt-4" onPress={() => router.replace("/")}>
        <Text className="text-primary font-semibold">Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}
