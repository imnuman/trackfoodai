import { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { MEAL_TYPES, MealType } from "@/lib/constants";
import { analyzeFood } from "@/lib/ai";
import { useScanStore } from "@/stores/scanStore";
import { useScanLimit } from "@/hooks/useScanLimit";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

export default function CameraScreen() {
  const router = useRouter();
  const { isProcessing, mealType, setProcessing, setResult, setMealType, setError } =
    useScanStore();
  const { canScan, remaining, incrementScan } = useScanLimit();
  const [selectedMeal, setSelectedMeal] = useState<MealType>(mealType);

  async function handleTakePhoto() {
    if (!canScan) {
      router.push("/paywall");
      return;
    }

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Camera access is required to scan food.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 0.6,
      base64: true,
      allowsEditing: false,
      exif: false,
    });

    if (result.canceled || !result.assets[0]?.base64) return;

    setMealType(selectedMeal);
    setProcessing(true);
    setError(null);

    try {
      const response = await analyzeFood(result.assets[0].base64, selectedMeal);
      setResult(response);
      incrementScan();
      router.push("/result");
    } catch (error: any) {
      setError(error?.message ?? "Failed to analyze food");
      Alert.alert("Error", "Failed to analyze your meal. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  async function handlePickFromGallery() {
    if (!canScan) {
      router.push("/paywall");
      return;
    }

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Photo library access is required.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.6,
      base64: true,
      allowsEditing: false,
      exif: false,
    });

    if (result.canceled || !result.assets[0]?.base64) return;

    setMealType(selectedMeal);
    setProcessing(true);
    setError(null);

    try {
      const response = await analyzeFood(result.assets[0].base64, selectedMeal);
      setResult(response);
      incrementScan();
      router.push("/result");
    } catch (error: any) {
      setError(error?.message ?? "Failed to analyze food");
      Alert.alert("Error", "Failed to analyze your meal. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center px-6">
        <Text className="text-2xl font-bold text-text-primary text-center mb-2">
          Scan your meal
        </Text>
        <Text className="text-sm text-text-secondary text-center mb-8">
          {remaining} free scan{remaining !== 1 ? "s" : ""} remaining today
        </Text>

        {/* Meal type selector */}
        <View className="flex-row flex-wrap justify-center gap-2 mb-8">
          {MEAL_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              className={`px-4 py-2 rounded-full ${
                selectedMeal === type ? "bg-primary" : "bg-gray-200"
              }`}
              onPress={() => setSelectedMeal(type)}
            >
              <Text
                className={`text-sm font-medium ${
                  selectedMeal === type ? "text-white" : "text-text-primary"
                }`}
              >
                {MEAL_LABELS[type]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Camera button */}
        <TouchableOpacity
          className="bg-primary rounded-2xl py-5 items-center mb-4"
          onPress={handleTakePhoto}
          disabled={isProcessing}
        >
          <Text className="text-white text-xl font-bold">Take Photo</Text>
        </TouchableOpacity>

        {/* Gallery button */}
        <TouchableOpacity
          className="border-2 border-primary rounded-2xl py-4 items-center"
          onPress={handlePickFromGallery}
          disabled={isProcessing}
        >
          <Text className="text-primary text-lg font-semibold">Choose from Gallery</Text>
        </TouchableOpacity>
      </View>

      {isProcessing && <LoadingOverlay />}
    </SafeAreaView>
  );
}
