import { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { createMMKV } from "react-native-mmkv";
import { calculateTargets } from "@/lib/calories";
import { createUserProfile } from "@/lib/firestore";
import { useAuthStore } from "@/stores/authStore";
import { GoalType, ActivityLevel } from "@/lib/constants";

const mmkv = createMMKV();

export default function PlanScreen() {
  const router = useRouter();
  const { userId, email, setOnboarded } = useAuthStore();
  const [saving, setSaving] = useState(false);

  const targets = useMemo(() => {
    const goal = (mmkv.getString("onboarding_goal") ?? "maintain") as GoalType;
    const sex = (mmkv.getString("onboarding_sex") ?? "male") as
      | "male"
      | "female";
    const age = mmkv.getNumber("onboarding_age") ?? 25;
    const heightCm = mmkv.getNumber("onboarding_height") ?? 175;
    const weightKg = mmkv.getNumber("onboarding_weight") ?? 70;
    const activityLevel = (mmkv.getString("onboarding_activity") ??
      "moderate") as ActivityLevel;

    return calculateTargets({
      sex,
      weightKg,
      heightCm,
      age,
      activityLevel,
      goal,
    });
  }, []);

  async function handleStart() {
    if (!userId || !email) return;
    setSaving(true);
    try {
      await createUserProfile(userId, email, {
        ...targets,
        units: "metric",
      });
      setOnboarded(true);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error", "Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <View className="flex-1 bg-white justify-center px-8">
      <Text className="text-2xl font-bold text-text-primary text-center mb-2">
        Your daily targets
      </Text>
      <Text className="text-base text-text-secondary text-center mb-10">
        Based on your profile, here's your plan
      </Text>

      <View className="bg-primary/10 rounded-2xl p-6 mb-6">
        <Text className="text-center text-5xl font-bold text-primary mb-1">
          {targets.dailyCalorieGoal}
        </Text>
        <Text className="text-center text-base text-text-secondary">
          calories per day
        </Text>
      </View>

      <View className="flex-row justify-between mb-8">
        <MacroTarget
          label="Protein"
          value={targets.dailyProteinGoal}
          unit="g"
          color="#3B82F6"
        />
        <MacroTarget
          label="Carbs"
          value={targets.dailyCarbGoal}
          unit="g"
          color="#F59E0B"
        />
        <MacroTarget
          label="Fat"
          value={targets.dailyFatGoal}
          unit="g"
          color="#EF4444"
        />
      </View>

      <TouchableOpacity
        className={`rounded-xl py-4 items-center ${saving ? "bg-gray-400" : "bg-primary"}`}
        onPress={handleStart}
        disabled={saving}
      >
        <Text className="text-white text-lg font-semibold">
          {saving ? "Setting up..." : "Start Tracking"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function MacroTarget({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  color: string;
}) {
  return (
    <View className="items-center flex-1">
      <Text className="text-2xl font-bold" style={{ color }}>
        {value}
        <Text className="text-sm">{unit}</Text>
      </Text>
      <Text className="text-sm text-text-secondary">{label}</Text>
    </View>
  );
}
