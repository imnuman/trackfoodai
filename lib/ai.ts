import functions from "@react-native-firebase/functions";
import { FoodItem } from "./firestore";
import { MealType } from "./constants";

interface AnalyzeFoodResponse {
  items: FoodItem[];
  totals: { calories: number; protein: number; carbs: number; fat: number };
}

export async function analyzeFood(
  imageBase64: string,
  mealType: MealType
): Promise<AnalyzeFoodResponse> {
  const callable = functions().httpsCallable("analyzeFood");
  const result = await callable({ imageBase64, mealType });
  return result.data as AnalyzeFoodResponse;
}
