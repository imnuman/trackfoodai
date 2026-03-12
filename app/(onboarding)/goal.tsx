import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GOAL_TYPES, GoalType } from "@/lib/constants";
import { createMMKV } from "react-native-mmkv";

const mmkv = createMMKV();

export default function GoalScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<GoalType | null>(null);

  function handleNext() {
    if (!selected) return;
    mmkv.set("onboarding_goal", selected);
    router.push("/(onboarding)/body");
  }

  return (
    <View className="flex-1 bg-white justify-center px-8">
      <Text className="text-2xl font-bold text-text-primary text-center mb-2">
        What's your goal?
      </Text>
      <Text className="text-base text-text-secondary text-center mb-10">
        We'll personalize your calorie targets
      </Text>

      {GOAL_TYPES.map((goal) => (
        <TouchableOpacity
          key={goal.key}
          className={`border-2 rounded-xl py-4 px-5 mb-3 ${
            selected === goal.key
              ? "border-primary bg-primary/10"
              : "border-gray-200"
          }`}
          onPress={() => setSelected(goal.key)}
        >
          <Text
            className={`text-lg font-semibold ${
              selected === goal.key ? "text-primary" : "text-text-primary"
            }`}
          >
            {goal.label}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        className={`rounded-xl py-4 items-center mt-6 ${
          selected ? "bg-primary" : "bg-gray-300"
        }`}
        onPress={handleNext}
        disabled={!selected}
      >
        <Text className="text-white text-lg font-semibold">Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
