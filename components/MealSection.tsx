import { View, Text } from "react-native";
import { FoodLog } from "@/lib/firestore";
import { MealType } from "@/lib/constants";
import { FoodItemCard } from "./FoodItemCard";

interface MealSectionProps {
  mealType: MealType;
  logs: FoodLog[];
}

const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

export function MealSection({ mealType, logs }: MealSectionProps) {
  if (logs.length === 0) return null;

  const totalCals = logs.reduce((sum, log) => sum + log.totals.calories, 0);

  return (
    <View className="mb-4">
      <View className="flex-row justify-between items-center px-4 py-2 bg-gray-50">
        <Text className="text-base font-semibold text-text-primary">
          {MEAL_LABELS[mealType]}
        </Text>
        <Text className="text-sm font-medium text-text-secondary">{totalCals} cal</Text>
      </View>
      {logs.flatMap((log) =>
        log.items.map((item, idx) => (
          <FoodItemCard key={`${log.id}-${idx}`} item={item} />
        ))
      )}
    </View>
  );
}
