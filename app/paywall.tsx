import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function PaywallScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center px-8">
        <Text className="text-3xl font-bold text-text-primary text-center mb-2">
          Unlock Unlimited Scans
        </Text>
        <Text className="text-base text-text-secondary text-center mb-10">
          You've used all your free scans for today. Upgrade to Premium for unlimited tracking.
        </Text>

        <View className="bg-primary/10 rounded-2xl p-6 mb-6">
          <Text className="text-center text-lg font-semibold text-text-primary mb-4">
            TrackFood AI Premium
          </Text>
          <Feature text="Unlimited food scans" />
          <Feature text="Detailed macro tracking" />
          <Feature text="Historical data & trends" />
          <Feature text="Priority AI processing" />
        </View>

        <View className="gap-3">
          <TouchableOpacity className="bg-primary rounded-xl py-4 items-center">
            <Text className="text-white text-lg font-bold">$9.99 / month</Text>
          </TouchableOpacity>
          <TouchableOpacity className="border-2 border-primary rounded-xl py-4 items-center">
            <Text className="text-primary text-lg font-bold">$29.99 / year</Text>
            <Text className="text-xs text-text-secondary">Save 75%</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="mt-6 items-center" onPress={() => router.back()}>
          <Text className="text-text-secondary text-base">Maybe Later</Text>
        </TouchableOpacity>

        <Text className="text-xs text-text-secondary text-center mt-4">
          Cancel anytime. Subscription auto-renews.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <View className="flex-row items-center mb-2">
      <Text className="text-primary mr-2">✓</Text>
      <Text className="text-base text-text-primary">{text}</Text>
    </View>
  );
}
