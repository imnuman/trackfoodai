import { useEffect, useState } from "react";
import { subscribeToDailySummary, getTodayDateString, DailySummary } from "@/lib/firestore";
import { useAuthStore } from "@/stores/authStore";

export function useDailySummary() {
  const userId = useAuthStore((s) => s.userId);
  const [summary, setSummary] = useState<DailySummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const date = getTodayDateString();
    const unsubscribe = subscribeToDailySummary(userId, date, (data) => {
      setSummary(data);
      setLoading(false);
    });
    return unsubscribe;
  }, [userId]);

  return { summary, loading };
}
