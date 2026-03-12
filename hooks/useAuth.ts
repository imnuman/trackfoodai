import { useEffect } from "react";
import { onAuthStateChanged } from "@/lib/auth";
import { useAuthStore } from "@/stores/authStore";

export function useAuth() {
  const { setUser, isAuthenticated, hasOnboarded, userId, email } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((user) => {
      if (user) {
        setUser(user.uid, user.email);
      } else {
        setUser(null, null);
      }
    });
    return unsubscribe;
  }, [setUser]);

  return { isAuthenticated, hasOnboarded, userId, email };
}
