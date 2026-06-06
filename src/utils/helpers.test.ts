import { describe, it, expect } from 'vitest';
import {
  parseIngredientsString,
  formatCurrency,
  calculateBudgetStats,
  validateBudget,
  validatePeopleCount,
  validateCookingTime,
} from './helpers';

describe('Helper Utilities', () => {
  describe('parseIngredientsString', () => {
    it('should split comma-separated ingredients and trim them', () => {
      const result = parseIngredientsString('Eggs, Milk, Flour , Butter ');
      expect(result).toEqual(['Eggs', 'Milk', 'Flour', 'Butter']);
    });

    it('should return empty array for empty input', () => {
      expect(parseIngredientsString('')).toEqual([]);
      expect(parseIngredientsString('   ')).toEqual([]);
    });

    it('should ignore duplicate commas or empty items', () => {
      const result = parseIngredientsString('Eggs,,Milk,,Flour,');
      expect(result).toEqual(['Eggs', 'Milk', 'Flour']);
    });
  });

  describe('formatCurrency', () => {
    it('should format numbers correctly to USD currency', () => {
      expect(formatCurrency(10.5)).toBe('$10.50');
      expect(formatCurrency(0)).toBe('$0.00');
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
    });

    it('should return $0.00 for invalid inputs', () => {
      expect(formatCurrency(NaN)).toBe('$0.00');
    });
  });

  describe('calculateBudgetStats', () => {
    it('should calculate accurate percentage', () => {
      const stats = calculateBudgetStats(100, 50);
      expect(stats.percent).toBe(50);
      expect(stats.status).toBe('safe');
    });

    it('should flag warning when exceeding 80%', () => {
      const stats = calculateBudgetStats(100, 85);
      expect(stats.percent).toBe(85);
      expect(stats.status).toBe('warning');
    });

    it('should flag danger when exceeding 100%', () => {
      const stats = calculateBudgetStats(100, 110);
      expect(stats.percent).toBe(110);
      expect(stats.status).toBe('danger');
    });

    it('should handle division by zero or negative budgets', () => {
      expect(calculateBudgetStats(0, 50).status).toBe('danger');
      expect(calculateBudgetStats(-10, 50).status).toBe('danger');
    });
  });

  describe('Validators', () => {
    it('validateBudget should validate values', () => {
      expect(validateBudget('')).toBe('Budget is required');
      expect(validateBudget('-10')).toBe('Budget must be a positive number');
      expect(validateBudget('abc')).toBe('Budget must be a positive number');
      expect(validateBudget('15.5')).toBeNull();
    });

    it('validatePeopleCount should validate boundaries', () => {
      expect(validatePeopleCount('')).toBe('Number of people is required');
      expect(validatePeopleCount('0')).toBe('Must be at least 1 person');
      expect(validatePeopleCount('101')).toBe('Max plan limit is 100 people');
      expect(validatePeopleCount('abc')).toBe('Must be at least 1 person');
      expect(validatePeopleCount('4')).toBeNull();
    });

    it('validateCookingTime should validate boundaries', () => {
      expect(validateCookingTime('')).toBe('Cooking time is required');
      expect(validateCookingTime('3')).toBe('Available cooking time must be at least 5 minutes');
      expect(validateCookingTime('500')).toBe('Available cooking time cannot exceed 480 minutes (8 hours)');
      expect(validateCookingTime('abc')).toBe('Available cooking time must be at least 5 minutes');
      expect(validateCookingTime('45')).toBeNull();
    });
  });
});
