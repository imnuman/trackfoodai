import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useScanStore } from "@/stores/scanStore";
import { useAuthStore } from "@/stores/authStore";
import { FoodItemCard } from "@/components/FoodItemCard";
import { saveFoodLog } from "@/lib/firestore";

export default function ResultScreen() {
  const router = useRouter();
  const { result, mealType, reset } = useScanStore();
  const userId = useAuthStore((s) => s.userId);
  const [saving, setSaving] = useState(false);

  if (!result) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-text-secondary">No results to show</Text>
        <TouchableOpacity className="mt-4" onPress={() => router.back()}>
          <Text className="text-primary font-semibold">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  async function handleLogMeal() {
    if (!userId) return;
    setSaving(true);
    try {
      await saveFoodLog(userId, mealType, result!.items, null);
      reset();
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error", "Failed to save meal. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <View className="px-6 pt-4 pb-2">
          <Text className="text-2xl font-bold text-text-primary">Results</Text>
          <Text className="text-sm text-text-secondary">
            {result.items.length} item{result.items.length !== 1 ? "s" : ""} detected
          </Text>
        </View>

        {/* Totals banner */}
        <View className="mx-6 bg-primary/10 rounded-xl p-4 mb-4">
          <Text className="text-center text-3xl font-bold text-primary">
            {result.totals.calories} cal
          </Text>
          <View className="flex-row justify-center mt-2 gap-4">
            <Text className="text-sm text-text-secondary">
              P: {result.totals.protein}g
            </Text>
            <Text className="text-sm text-text-secondary">
              C: {result.totals.carbs}g
            </Text>
            <Text className="text-sm text-text-secondary">
              F: {result.totals.fat}g
            </Text>
          </View>
        </View>

        {/* Food items */}
        <View className="mx-6 rounded-xl overflow-hidden border border-gray-200">
          {result.items.map((item, idx) => (
            <FoodItemCard key={idx} item={item} />
          ))}
        </View>
      </ScrollView>

      {/* Bottom action */}
      <View className="px-6 pb-6 pt-3">
        <TouchableOpacity
          className={`rounded-xl py-4 items-center ${saving ? "bg-gray-400" : "bg-primary"}`}
          onPress={handleLogMeal}
          disabled={saving}
        >
          <Text className="text-white text-lg font-semibold">
            {saving ? "Saving..." : "Log Meal"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="mt-3 items-center"
          onPress={() => {
            reset();
            router.back();
          }}
        >
          <Text className="text-text-secondary text-base">Discard</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
