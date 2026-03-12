import storage from "@react-native-firebase/storage";

export async function uploadFoodPhoto(
  userId: string,
  imageUri: string
): Promise<string> {
  const filename = `food_${Date.now()}.jpg`;
  const ref = storage().ref(`users/${userId}/photos/${filename}`);
  await ref.putFile(imageUri);
  return ref.getDownloadURL();
}
