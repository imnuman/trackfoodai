import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalorieRing } from "@/components/CalorieRing";
import { MacroBar } from "@/components/MacroBar";
import { useDailySummary } from "@/hooks/useDailySummary";
import { useAuthStore } from "@/stores/authStore";
import { useEffect, useState } from "react";
import { getUserSettings, UserSettings } from "@/lib/firestore";

export default function HomeScreen() {
  const userId = useAuthStore((s) => s.userId);
  const { summary, loading } = useDailySummary();
  const [settings, setSettings] = useState<UserSettings | null>(null);

  useEffect(() => {
    if (!userId) return;
    getUserSettings(userId).then(setSettings);
  }, [userId]);

  const goals = settings ?? {
    dailyCalorieGoal: 2000,
    dailyProteinGoal: 150,
    dailyCarbGoal: 250,
    dailyFatGoal: 65,
  };

  const consumed = summary?.totals ?? { calories: 0, protein: 0, carbs: 0, fat: 0 };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerClassName="pb-8">
        <View className="px-6 pt-4 pb-2">
          <Text className="text-2xl font-bold text-text-primary">Today</Text>
          <Text className="text-sm text-text-secondary">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </View>

        <View className="items-center py-6">
          <CalorieRing consumed={consumed.calories} goal={goals.dailyCalorieGoal} />
        </View>

        <View className="px-6">
          <MacroBar
            label="Protein"
            current={consumed.protein}
            goal={goals.dailyProteinGoal}
            color="#3B82F6"
          />
          <MacroBar
            label="Carbs"
            current={consumed.carbs}
            goal={goals.dailyCarbGoal}
            color="#F59E0B"
          />
          <MacroBar
            label="Fat"
            current={consumed.fat}
            goal={goals.dailyFatGoal}
            color="#EF4444"
          />
        </View>

        {!summary && !loading && (
          <View className="items-center mt-8 px-6">
            <Text className="text-lg font-medium text-text-secondary text-center">
              No meals logged yet today
            </Text>
            <Text className="text-sm text-text-secondary text-center mt-1">
              Tap the Scan tab to photograph your first meal
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
