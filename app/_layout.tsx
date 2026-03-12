import "@/global.css";
import { Slot } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { StatusBar } from "expo-status-bar";

const queryClient = new QueryClient();

function AuthListener({ children }: { children: React.ReactNode }) {
  useAuth();
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthListener>
        <StatusBar style="dark" />
        <Slot />
      </AuthListener>
    </QueryClientProvider>
  );
}
