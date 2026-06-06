import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import type { GeminiInput, NewFullPlanResponse } from '../types/planner';

/**
 * Checks if the API key format is correct.
 */
export function isValidApiKeyFormat(key: string): boolean {
  if (!key) return false;
  return key.trim().length >= 30;
}

/**
 * Generates a structured daily meal plan based on budget, people, diet, and ingredients.
 * Uses the @google/generative-ai SDK.
 */
export async function generateMealPlan(data: GeminiInput): Promise<NewFullPlanResponse> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key') || '';
  if (!apiKey) {
    throw new Error('API Key is missing. Please configure it in settings or VITE_GEMINI_API_KEY environment variable.');
  }

  // Initialize the Generative AI client
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `
    You are an expert chef and budget-conscious nutritionist.
    Create a detailed daily meal plan (Breakfast, Lunch, and Dinner) matching these parameters:
    - Daily Budget: $${data.budget} USD (Total budget available for the day's meals for ALL people)
    - Number of People: ${data.people} person(s)
    - Available Ingredients: ${data.ingredients || 'None specified'}
    - Dietary Preference: ${data.diet}
    - Available Cooking Time: ${data.cookingTime} minutes

    Important instructions:
    1. Try to incorporate the available ingredients as much as possible.
    2. Estimate realistic costs for any additional ingredients needed.
    3. Perform a budget feasibility analysis. Decide if the target daily budget of $${data.budget} is realistic to feed ${data.people} people. Write the conclusion in budgetStatus.
    4. Propose substitutions for ingredients that are expensive or might violate the dietary constraints.
    5. Recipes should have clear step-by-step instructions.
    6. Provide a timeline of preparation tasks throughout the day (e.g. at specific times or relative slots like morning, noon, evening).
  `;

  // Define structured JSON Schema for @google/generative-ai
  const mealSchema = {
    type: SchemaType.OBJECT,
    properties: {
      recipeName: { type: SchemaType.STRING },
      description: { type: SchemaType.STRING },
      prepTime: { type: SchemaType.STRING },
      cookingTime: { type: SchemaType.STRING },
      ingredients: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING }
      },
      instructions: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING }
      }
    },
    required: ['recipeName', 'description', 'prepTime', 'cookingTime', 'ingredients', 'instructions']
  } as const;

  const responseSchema = {
    type: SchemaType.OBJECT,
    properties: {
      breakfast: mealSchema,
      lunch: mealSchema,
      dinner: mealSchema,
      groceryList: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING }
      },
      substitutions: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING }
      },
      budgetStatus: { type: SchemaType.STRING },
      estimatedCost: { type: SchemaType.NUMBER },
      timeline: {
        type: SchemaType.ARRAY,
        items: {
          type: SchemaType.OBJECT,
          properties: {
            time: { type: SchemaType.STRING },
            task: { type: SchemaType.STRING }
          },
          required: ['time', 'task']
        }
      }
    },
    required: ['breakfast', 'lunch', 'dinner', 'groceryList', 'substitutions', 'budgetStatus', 'estimatedCost', 'timeline']
  } as const;

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema as any,
        temperature: 0.2,
      }
    });

    const response = await result.response;
    const text = response.text();
    if (!text) {
      throw new Error('Received an empty response from Gemini API.');
    }

    // JSON parsing protection
    try {
      const parsedData: NewFullPlanResponse = JSON.parse(text);
      return parsedData;
    } catch (parseError) {
      console.error('Failed to parse Gemini JSON output. Raw text:', text);
      throw new Error('Failed to parse the generated cooking plan. Please try again.');
    }
  } catch (error: any) {
    console.error('Gemini Service Generation Error:', error);
    
    // Provide a user-friendly error message based on common API errors
    if (error.status === 403 || error.message?.includes('API key') || error.message?.includes('Key not valid')) {
      throw new Error('Invalid API Key. Please verify your Gemini API key settings and try again.');
    }
    if (error.status === 429 || error.message?.includes('quota')) {
      throw new Error('Rate limit exceeded. Please wait a minute before generating another plan.');
    }
    
    throw new Error(error.message || 'Failed to generate meal plan. Please check your internet connection and try again.');
  }
}
