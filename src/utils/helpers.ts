/**
 * Splits a comma-separated string of ingredients, trims whitespace,
 * filters out empty items, and returns an array of strings.
 */
export function parseIngredientsString(input: string): string[] {
  if (!input) return [];
  return input
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

/**
 * Formats a numeric value into a USD currency string.
 */
export function formatCurrency(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return '$0.00';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Calculates budget status categories and percentage spent.
 */
export interface BudgetStats {
  percent: number;
  status: 'safe' | 'warning' | 'danger';
}

export function calculateBudgetStats(budget: number, estimatedCost: number): BudgetStats {
  if (!budget || budget <= 0) {
    return { percent: 100, status: 'danger' };
  }
  
  const percent = Math.round((estimatedCost / budget) * 100);
  
  let status: 'safe' | 'warning' | 'danger' = 'safe';
  if (percent > 100) {
    status = 'danger';
  } else if (percent > 80) {
    status = 'warning';
  }
  
  return { percent, status };
}

/**
 * Validates budget input. Returns error string if invalid, null if valid.
 */
export function validateBudget(value: string): string | null {
  if (!value) return 'Budget is required';
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) {
    return 'Budget must be a positive number';
  }
  return null;
}

/**
 * Validates people count input. Returns error string if invalid, null if valid.
 */
export function validatePeopleCount(value: string): string | null {
  if (!value) return 'Number of people is required';
  const num = parseInt(value, 10);
  if (isNaN(num) || num <= 0) {
    return 'Must be at least 1 person';
  }
  if (num > 100) {
    return 'Max plan limit is 100 people';
  }
  return null;
}

/**
 * Validates cooking time available. Returns error string if invalid, null if valid.
 */
export function validateCookingTime(value: string): string | null {
  if (!value) return 'Cooking time is required';
  const num = parseInt(value, 10);
  if (isNaN(num) || num < 5) {
    return 'Available cooking time must be at least 5 minutes';
  }
  if (num > 480) {
    return 'Available cooking time cannot exceed 480 minutes (8 hours)';
  }
  return null;
}
