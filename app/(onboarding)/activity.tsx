import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { ACTIVITY_LEVELS, ActivityLevel } from "@/lib/constants";
import { createMMKV } from "react-native-mmkv";

const mmkv = createMMKV();

export default function ActivityScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<ActivityLevel | null>(null);

  function handleNext() {
    if (!selected) return;
    mmkv.set("onboarding_activity", selected);
    router.push("/(onboarding)/plan");
  }

  return (
    <View className="flex-1 bg-white justify-center px-8">
      <Text className="text-2xl font-bold text-text-primary text-center mb-2">
        Activity level
      </Text>
      <Text className="text-base text-text-secondary text-center mb-10">
        How active are you on a typical week?
      </Text>

      {ACTIVITY_LEVELS.map((level) => (
        <TouchableOpacity
          key={level.key}
          className={`border-2 rounded-xl py-4 px-5 mb-3 ${
            selected === level.key
              ? "border-primary bg-primary/10"
              : "border-gray-200"
          }`}
          onPress={() => setSelected(level.key)}
        >
          <Text
            className={`text-lg font-semibold ${
              selected === level.key ? "text-primary" : "text-text-primary"
            }`}
          >
            {level.label}
          </Text>
          <Text className="text-sm text-text-secondary mt-1">
            {level.description}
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
