import { ActivityLevel, GoalType, ACTIVITY_LEVELS, GOAL_TYPES } from "./constants";

interface UserProfile {
  sex: "male" | "female";
  weightKg: number;
  heightCm: number;
  age: number;
  activityLevel: ActivityLevel;
  goal: GoalType;
}

// Mifflin-St Jeor equation
function calculateBMR(sex: string, weightKg: number, heightCm: number, age: number): number {
  if (sex === "male") {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function calculateTargets(profile: UserProfile) {
  const bmr = calculateBMR(profile.sex, profile.weightKg, profile.heightCm, profile.age);

  const activity = ACTIVITY_LEVELS.find((a) => a.key === profile.activityLevel);
  const goalConfig = GOAL_TYPES.find((g) => g.key === profile.goal);

  const tdee = bmr * (activity?.multiplier ?? 1.55);
  const dailyCalories = Math.round(tdee + (goalConfig?.modifier ?? 0));

  // Macro split: 30% protein, 40% carbs, 30% fat
  const proteinCals = dailyCalories * 0.3;
  const carbsCals = dailyCalories * 0.4;
  const fatCals = dailyCalories * 0.3;

  return {
    dailyCalorieGoal: dailyCalories,
    dailyProteinGoal: Math.round(proteinCals / 4), // 4 cal/g
    dailyCarbGoal: Math.round(carbsCals / 4), // 4 cal/g
    dailyFatGoal: Math.round(fatCals / 9), // 9 cal/g
  };
}
