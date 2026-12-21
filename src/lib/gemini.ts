import { GoogleGenAI } from "@google/genai";
import connectToDatabase from "./db";
import { Settings } from "./models";
import {
  buildProductImageAnalysisPrompt,
  cleanText,
  extractJsonObject,
  normalizeSingleLine,
  normalizeStringList,
  trimAtWordBoundary,
  trimSlugAtBoundary,
} from "./seo-prompts";

export interface AnalyzedProductImage {
  title: string;
  description: string;
  slug: string;
  metaDescription: string;
  brand: string;
  category: string;
  categoryName: string;
  specifications: Record<string, string>;
  keywords: string[];
  imageAltText: string;
  needsReview: string[];
}

export async function analyzeProductImage(
  imageBase64: string,
  mimeType: string,
  categories: string[] = []
): Promise<AnalyzedProductImage> {
  // Fetch settings from MongoDB
  await connectToDatabase();
  const settings = await Settings.findOne();
  
  const apiKey = settings?.geminiApiKey || process.env.GEMINI_API_KEY || "";
  console.log("Gemini API Key check:", apiKey ? `Present (length: ${apiKey.length})` : "Missing");
  
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables or Sanity settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const modelName = settings?.geminiModel || "gemini-2.5-flash";
  console.log(`Using Gemini Model: ${modelName} via @google/genai SDK`);

  const prompt = buildProductImageAnalysisPrompt(categories);

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { text: prompt },
        {
          inlineData: {
            data: imageBase64,
            mimeType: mimeType
          }
        }
      ],
      config: {
        temperature: 0.3,
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }
    
    const parsed = extractJsonObject<Record<string, unknown>>(text);
    const title = trimAtWordBoundary(normalizeSingleLine(parsed.title), 60);
    const category = normalizeSingleLine(parsed.category || parsed.categoryName).slice(0, 120);
    const rawSpecs =
      parsed.specifications && typeof parsed.specifications === "object" && !Array.isArray(parsed.specifications)
        ? (parsed.specifications as Record<string, unknown>)
        : {};
    const specifications: Record<string, string> = {};
    for (const [key, val] of Object.entries(rawSpecs)) {
      const k = normalizeSingleLine(key).slice(0, 80);
      const v = normalizeSingleLine(val == null ? "" : String(val)).slice(0, 200);
      if (k && v) specifications[k] = v;
    }

    return {
      title,
      description: cleanText(parsed.description, 4000),
      slug: trimSlugAtBoundary(normalizeSingleLine(parsed.slug) || title, 60),
      metaDescription: trimAtWordBoundary(normalizeSingleLine(parsed.metaDescription), 155),
      brand: normalizeSingleLine(parsed.brand).slice(0, 100),
      category,
      categoryName: category,
      specifications,
      keywords: normalizeStringList(parsed.keywords, { maxItems: 10, maxItemLength: 80, lowercase: true }),
      imageAltText: trimAtWordBoundary(normalizeSingleLine(parsed.imageAltText), 125),
      needsReview: normalizeStringList(parsed.needsReview, { maxItems: 10, maxItemLength: 160 }),
    };
  } catch (error: any) {
    console.error("Gemini API detailed error:", error);
    
    // Better user-facing error message
    let errorMessage = "AI Analysis failed.";
    if (error.status === 429 || error.message?.includes("429")) {
      errorMessage = "AI limit reached. Please wait a minute or fill details manually.";
    } else if (error.status === 404 || error.message?.includes("404")) {
      errorMessage = "AI model currently unavailable. Please try again later.";
    } else if (error.status === 403 || error.message?.includes("403")) {
      errorMessage = `Access Denied: Your API key does not have access to the model '${modelName}'. Please switch models in settings.`;
    } else if (error.message?.includes("API key")) {
      errorMessage = "Invalid Gemini API key. Please check your Sanity settings or .env file.";
    }
    
    throw new Error(errorMessage);
  }
}
