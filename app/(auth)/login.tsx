import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { signUpWithEmail, signInWithEmail } from "@/lib/auth";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(true);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await signUpWithEmail(email.trim(), password);
        router.replace("/(onboarding)/goal");
      } else {
        await signInWithEmail(email.trim(), password);
        router.replace("/(tabs)");
      }
    } catch (error: any) {
      const message =
        error?.code === "auth/email-already-in-use"
          ? "Email already in use. Try signing in."
          : error?.code === "auth/wrong-password"
            ? "Incorrect password."
            : error?.code === "auth/user-not-found"
              ? "No account found. Try signing up."
              : error?.code === "auth/invalid-email"
                ? "Invalid email address."
                : "Something went wrong. Please try again.";
      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <View className="flex-1 justify-center px-8">
        <Text className="text-4xl font-bold text-primary text-center mb-2">
          TrackFood AI
        </Text>
        <Text className="text-base text-text-secondary text-center mb-10">
          Snap a photo. Track your calories.
        </Text>

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-3"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
        />

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-6"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete={isSignUp ? "new-password" : "current-password"}
        />

        <TouchableOpacity
          className={`rounded-xl py-4 items-center ${loading ? "bg-gray-400" : "bg-primary"}`}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text className="text-white text-lg font-semibold">
            {loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="mt-4 items-center"
          onPress={() => setIsSignUp(!isSignUp)}
        >
          <Text className="text-primary text-base">
            {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
