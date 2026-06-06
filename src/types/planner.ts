export interface GeminiInput {
  budget: number;
  people: number;
  diet: string;
  ingredients: string;
  cookingTime: string; // e.g. "45" or "45 minutes"
}

export interface NewMealPlanItem {
  recipeName: string;
  description: string;
  prepTime: string; // e.g., "15 mins"
  cookingTime: string; // e.g., "30 mins"
  ingredients: string[]; // simple string array as requested
  instructions: string[];
}

export interface TimelineEvent {
  time: string; // e.g., "08:00 AM" or "Breakfast Prep"
  task: string; // details of the step
}

export interface NewFullPlanResponse {
  breakfast: NewMealPlanItem;
  lunch: NewMealPlanItem;
  dinner: NewMealPlanItem;
  groceryList: string[]; // simple list of grocery item strings as requested
  substitutions: string[]; // simple list of substitution strings as requested
  budgetStatus: string; // explanation of feasibility
  estimatedCost: number; // total numeric cost
  timeline: TimelineEvent[];
}
