import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, hasOnboarded } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.replace("/(auth)/login");
      } else if (!hasOnboarded) {
        router.replace("/(onboarding)/goal");
      } else {
        router.replace("/(tabs)");
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, hasOnboarded, router]);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ActivityIndicator size="large" color="#10B981" />
    </View>
  );
}
