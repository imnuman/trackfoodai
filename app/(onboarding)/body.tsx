import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { createMMKV } from "react-native-mmkv";

const mmkv = createMMKV();

export default function BodyScreen() {
  const router = useRouter();
  const [sex, setSex] = useState<"male" | "female" | null>(null);
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const isValid = sex && age && height && weight;

  function handleNext() {
    if (!isValid) return;
    mmkv.set("onboarding_sex", sex!);
    mmkv.set("onboarding_age", parseInt(age, 10));
    mmkv.set("onboarding_height", parseFloat(height));
    mmkv.set("onboarding_weight", parseFloat(weight));
    router.push("/(onboarding)/activity");
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentContainerClassName="justify-center px-8 py-16"
    >
      <Text className="text-2xl font-bold text-text-primary text-center mb-2">
        About you
      </Text>
      <Text className="text-base text-text-secondary text-center mb-10">
        Used to calculate your daily targets
      </Text>

      <Text className="text-sm font-medium text-text-secondary mb-2">Sex</Text>
      <View className="flex-row mb-4 gap-3">
        {(["male", "female"] as const).map((s) => (
          <TouchableOpacity
            key={s}
            className={`flex-1 border-2 rounded-xl py-3 items-center ${
              sex === s ? "border-primary bg-primary/10" : "border-gray-200"
            }`}
            onPress={() => setSex(s)}
          >
            <Text
              className={`text-base font-semibold ${
                sex === s ? "text-primary" : "text-text-primary"
              }`}
            >
              {s === "male" ? "Male" : "Female"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className="text-sm font-medium text-text-secondary mb-2">Age</Text>
      <TextInput
        className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
        placeholder="25"
        value={age}
        onChangeText={setAge}
        keyboardType="number-pad"
      />

      <Text className="text-sm font-medium text-text-secondary mb-2">
        Height (cm)
      </Text>
      <TextInput
        className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
        placeholder="175"
        value={height}
        onChangeText={setHeight}
        keyboardType="decimal-pad"
      />

      <Text className="text-sm font-medium text-text-secondary mb-2">
        Weight (kg)
      </Text>
      <TextInput
        className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
        placeholder="70"
        value={weight}
        onChangeText={setWeight}
        keyboardType="decimal-pad"
      />

      <TouchableOpacity
        className={`rounded-xl py-4 items-center mt-4 ${isValid ? "bg-primary" : "bg-gray-300"}`}
        onPress={handleNext}
        disabled={!isValid}
      >
        <Text className="text-white text-lg font-semibold">Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
