import { useEffect, useState } from "react";
import { subscribeToFoodLogs, getTodayDateString, FoodLog } from "@/lib/firestore";
import { useAuthStore } from "@/stores/authStore";

export function useFoodLogs() {
  const userId = useAuthStore((s) => s.userId);
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const date = getTodayDateString();
    const unsubscribe = subscribeToFoodLogs(userId, date, (data) => {
      setLogs(data);
      setLoading(false);
    });
    return unsubscribe;
  }, [userId]);

  return { logs, loading };
}
