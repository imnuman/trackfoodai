import { View, Text } from "react-native";
import { FoodItem } from "@/lib/firestore";

interface FoodItemCardProps {
  item: FoodItem;
}

export function FoodItemCard({ item }: FoodItemCardProps) {
  return (
    <View className="flex-row items-center justify-between py-3 px-4 bg-white border-b border-gray-100">
      <View className="flex-1 mr-3">
        <Text className="text-base font-medium text-text-primary">{item.name}</Text>
        <Text className="text-sm text-text-secondary">{item.servingSize}</Text>
      </View>
      <View className="items-end">
        <Text className="text-base font-bold text-text-primary">{item.calories} cal</Text>
        <Text className="text-xs text-text-secondary">
          P:{item.protein}g C:{item.carbs}g F:{item.fat}g
        </Text>
      </View>
    </View>
  );
}
