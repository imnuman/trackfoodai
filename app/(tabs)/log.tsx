import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFoodLogs } from "@/hooks/useFoodLogs";
import { MealSection } from "@/components/MealSection";
import { MEAL_TYPES } from "@/lib/constants";

export default function LogScreen() {
  const { logs, loading } = useFoodLogs();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 pt-4 pb-2">
        <Text className="text-2xl font-bold text-text-primary">Food Log</Text>
        <Text className="text-sm text-text-secondary">Today's meals</Text>
      </View>

      <ScrollView className="flex-1">
        {logs.length === 0 && !loading ? (
          <View className="items-center mt-16 px-6">
            <Text className="text-lg font-medium text-text-secondary text-center">
              No meals logged yet
            </Text>
            <Text className="text-sm text-text-secondary text-center mt-1">
              Scan your food to start tracking
            </Text>
          </View>
        ) : (
          MEAL_TYPES.map((type) => (
            <MealSection
              key={type}
              mealType={type}
              logs={logs.filter((l) => l.mealType === type)}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
