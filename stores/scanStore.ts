import { create } from "zustand";
import { FoodItem } from "@/lib/firestore";
import { MealType } from "@/lib/constants";

interface ScanState {
  isProcessing: boolean;
  result: { items: FoodItem[]; totals: { calories: number; protein: number; carbs: number; fat: number } } | null;
  mealType: MealType;
  error: string | null;
  setProcessing: (value: boolean) => void;
  setResult: (result: ScanState["result"]) => void;
  setMealType: (type: MealType) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useScanStore = create<ScanState>((set) => ({
  isProcessing: false,
  result: null,
  mealType: "lunch",
  error: null,
  setProcessing: (value) => set({ isProcessing: value }),
  setResult: (result) => set({ result }),
  setMealType: (type) => set({ mealType: type }),
  setError: (error) => set({ error }),
  reset: () => set({ isProcessing: false, result: null, error: null }),
}));
