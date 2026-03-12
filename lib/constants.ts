export const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"] as const;
export type MealType = (typeof MEAL_TYPES)[number];

export const FREE_SCAN_LIMIT = 3;

export const DEFAULT_GOALS = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 65,
};

export const ACTIVITY_LEVELS = [
  { key: "sedentary", label: "Sedentary", description: "Little or no exercise", multiplier: 1.2 },
  { key: "light", label: "Lightly Active", description: "Exercise 1-3 days/week", multiplier: 1.375 },
  { key: "moderate", label: "Moderately Active", description: "Exercise 3-5 days/week", multiplier: 1.55 },
  { key: "active", label: "Very Active", description: "Exercise 6-7 days/week", multiplier: 1.725 },
] as const;

export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number]["key"];

export const GOAL_TYPES = [
  { key: "lose", label: "Lose Weight", modifier: -500 },
  { key: "maintain", label: "Maintain Weight", modifier: 0 },
  { key: "gain", label: "Gain Weight", modifier: 300 },
] as const;

export type GoalType = (typeof GOAL_TYPES)[number]["key"];
