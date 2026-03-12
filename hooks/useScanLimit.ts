import { createMMKV } from "react-native-mmkv";
import { FREE_SCAN_LIMIT } from "@/lib/constants";
import { getTodayDateString } from "@/lib/firestore";

const mmkv = createMMKV();

function getScanKey(): string {
  return `scans_${getTodayDateString()}`;
}

export function useScanLimit() {
  const key = getScanKey();
  const count = mmkv.getNumber(key) ?? 0;
  const canScan = count < FREE_SCAN_LIMIT;
  const remaining = Math.max(0, FREE_SCAN_LIMIT - count);

  function incrementScan() {
    const current = mmkv.getNumber(key) ?? 0;
    mmkv.set(key, current + 1);
  }

  return { canScan, remaining, scanCount: count, incrementScan };
}
