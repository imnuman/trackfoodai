import { onCall, HttpsError } from "firebase-functions/v2/https";
import {
  GoogleGenerativeAI,
  SchemaType,
  type ObjectSchema,
} from "@google/generative-ai";

const FOOD_ANALYSIS_PROMPT = `You are a professional nutritionist analyzing a food photo.
Identify EVERY distinct food item visible.
For each item, estimate portion size using visual cues (plate size, utensils, standard servings).

Return JSON:
{
  "items": [
    {
      "name": "Grilled chicken breast",
      "calories": 165,
      "protein": 31,
      "carbs": 0,
      "fat": 3.6,
      "servingSize": "100g",
      "confidence": "high"
    }
  ],
  "totals": { "calories": 0, "protein": 0, "carbs": 0, "fat": 0 }
}

Rules:
- Estimate portions conservatively (slightly over rather than wildly under)
- Use standard USDA nutritional values per 100g, scale to estimated portion
- confidence: "high", "medium", or "low"
- totals = sum of all items
- All numeric values are numbers, not strings
- Include condiments, sauces, oils if visible
- For drinks, estimate volume and include calories
- If you cannot identify a food, estimate based on appearance`;

const responseSchema: ObjectSchema = {
  type: SchemaType.OBJECT,
  properties: {
    items: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          name: { type: SchemaType.STRING },
          calories: { type: SchemaType.NUMBER },
          protein: { type: SchemaType.NUMBER },
          carbs: { type: SchemaType.NUMBER },
          fat: { type: SchemaType.NUMBER },
          servingSize: { type: SchemaType.STRING },
          confidence: {
            type: SchemaType.STRING,
            enum: ["high", "medium", "low"],
            format: "enum",
          },
        },
        required: [
          "name",
          "calories",
          "protein",
          "carbs",
          "fat",
          "servingSize",
          "confidence",
        ],
      },
    },
    totals: {
      type: SchemaType.OBJECT,
      properties: {
        calories: { type: SchemaType.NUMBER },
        protein: { type: SchemaType.NUMBER },
        carbs: { type: SchemaType.NUMBER },
        fat: { type: SchemaType.NUMBER },
      },
      required: ["calories", "protein", "carbs", "fat"],
    },
  },
  required: ["items", "totals"],
};

export const analyzeFood = onCall(
  {
    maxInstances: 40,
    timeoutSeconds: 60,
    memory: "512MiB",
    region: "us-central1",
  },
  async (request) => {
    // Auth check
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Must be authenticated");
    }

    const { imageBase64, mealType } = request.data;

    if (!imageBase64 || typeof imageBase64 !== "string") {
      throw new HttpsError("invalid-argument", "imageBase64 is required");
    }

    if (
      !mealType ||
      !["breakfast", "lunch", "dinner", "snack"].includes(mealType)
    ) {
      throw new HttpsError("invalid-argument", "Valid mealType is required");
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new HttpsError("internal", "AI service not configured");
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema,
        },
      });

      const result = await model.generateContent([
        { text: FOOD_ANALYSIS_PROMPT },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: imageBase64,
          },
        },
      ]);

      const text = result.response.text();
      const parsed = JSON.parse(text);

      // Validate structure
      if (!parsed.items || !Array.isArray(parsed.items) || !parsed.totals) {
        throw new Error("Invalid response structure");
      }

      // Recalculate totals for safety
      const totals = parsed.items.reduce(
        (acc: any, item: any) => ({
          calories: acc.calories + (item.calories ?? 0),
          protein: acc.protein + (item.protein ?? 0),
          carbs: acc.carbs + (item.carbs ?? 0),
          fat: acc.fat + (item.fat ?? 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 },
      );

      return {
        items: parsed.items.map((item: any) => ({
          name: String(item.name),
          calories: Math.round(Number(item.calories)),
          protein: Math.round(Number(item.protein) * 10) / 10,
          carbs: Math.round(Number(item.carbs) * 10) / 10,
          fat: Math.round(Number(item.fat) * 10) / 10,
          servingSize: String(item.servingSize),
          confidence: item.confidence ?? "medium",
        })),
        totals: {
          calories: Math.round(totals.calories),
          protein: Math.round(totals.protein * 10) / 10,
          carbs: Math.round(totals.carbs * 10) / 10,
          fat: Math.round(totals.fat * 10) / 10,
        },
      };
    } catch (error: any) {
      console.error("Gemini API error:", error);
      if (error instanceof HttpsError) throw error;
      throw new HttpsError("internal", "Failed to analyze food image");
    }
  },
);
