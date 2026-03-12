import firestore from "@react-native-firebase/firestore";
import { MealType } from "./constants";

export interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  confidence: "high" | "medium" | "low";
}

export interface FoodLog {
  id?: string;
  date: string;
  mealType: MealType;
  createdAt: FirebaseFirestoreTypes.Timestamp;
  items: FoodItem[];
  totals: { calories: number; protein: number; carbs: number; fat: number };
  source: "photo" | "manual";
  photoURL: string | null;
  status: "processing" | "complete" | "failed";
}

export interface DailySummary {
  totals: { calories: number; protein: number; carbs: number; fat: number };
  goalCalories: number;
  mealCount: number;
}

export interface UserSettings {
  dailyCalorieGoal: number;
  dailyProteinGoal: number;
  dailyCarbGoal: number;
  dailyFatGoal: number;
  units: "metric" | "imperial";
}

import { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";

function usersRef() {
  return firestore().collection("users");
}

function foodLogsRef(userId: string) {
  return usersRef().doc(userId).collection("foodLogs");
}

function dailySummariesRef(userId: string) {
  return usersRef().doc(userId).collection("dailySummaries");
}

export async function createUserProfile(
  userId: string,
  email: string,
  settings: UserSettings
) {
  await usersRef().doc(userId).set({
    email,
    createdAt: firestore.FieldValue.serverTimestamp(),
    updatedAt: firestore.FieldValue.serverTimestamp(),
    settings,
    subscription: { status: "free", expiresAt: null },
    stats: { totalScans: 0, lastLogDate: null },
  });
}

export async function getUserSettings(userId: string): Promise<UserSettings | null> {
  const doc = await usersRef().doc(userId).get();
  if (!doc.exists) return null;
  return doc.data()?.settings ?? null;
}

export function getTodayDateString(): string {
  const now = new Date();
  return now.toISOString().split("T")[0];
}

export async function saveFoodLog(
  userId: string,
  mealType: MealType,
  items: FoodItem[],
  photoURL: string | null
) {
  const date = getTodayDateString();
  const totals = items.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fat: acc.fat + item.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const batch = firestore().batch();

  // Add food log
  const logRef = foodLogsRef(userId).doc();
  batch.set(logRef, {
    date,
    mealType,
    createdAt: firestore.FieldValue.serverTimestamp(),
    items,
    totals,
    source: "photo",
    photoURL,
    status: "complete",
  });

  // Update daily summary
  const summaryRef = dailySummariesRef(userId).doc(date);
  batch.set(
    summaryRef,
    {
      totals: {
        calories: firestore.FieldValue.increment(totals.calories),
        protein: firestore.FieldValue.increment(totals.protein),
        carbs: firestore.FieldValue.increment(totals.carbs),
        fat: firestore.FieldValue.increment(totals.fat),
      },
      mealCount: firestore.FieldValue.increment(1),
    },
    { merge: true }
  );

  // Update user stats
  batch.update(usersRef().doc(userId), {
    "stats.totalScans": firestore.FieldValue.increment(1),
    "stats.lastLogDate": date,
    updatedAt: firestore.FieldValue.serverTimestamp(),
  });

  await batch.commit();
  return logRef.id;
}

export function subscribeToDailySummary(
  userId: string,
  date: string,
  callback: (summary: DailySummary | null) => void
) {
  return dailySummariesRef(userId)
    .doc(date)
    .onSnapshot((doc) => {
      if (!doc.exists) {
        callback(null);
        return;
      }
      callback(doc.data() as DailySummary);
    });
}

export function subscribeToFoodLogs(
  userId: string,
  date: string,
  callback: (logs: FoodLog[]) => void
) {
  return foodLogsRef(userId)
    .where("date", "==", date)
    .orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      const logs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as FoodLog[];
      callback(logs);
    });
}
