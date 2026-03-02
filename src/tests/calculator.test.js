const { add, subtract, multiply, divide } = require('../calculator');

describe('Calculator Functions', () => {
  
  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add multiple numbers', () => {
      expect(add(2, 3, 5)).toBe(10);
    });

    test('should handle negative numbers', () => {
      expect(add(-5, 3)).toBe(-2);
    });

    test('should handle zero', () => {
      expect(add(0, 5)).toBe(5);
    });

    test('should return 0 for no arguments', () => {
      expect(add()).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(add(2.5, 3.5)).toBe(6);
    });

    test('should handle large numbers', () => {
      expect(add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('should subtract multiple numbers', () => {
      expect(subtract(20, 5, 3)).toBe(12);
    });

    test('should handle negative result', () => {
      expect(subtract(5, 10)).toBe(-5);
    });

    test('should handle negative numbers', () => {
      expect(subtract(-5, -3)).toBe(-2);
    });

    test('should handle zero', () => {
      expect(subtract(5, 0)).toBe(5);
    });

    test('should return 0 for no arguments', () => {
      expect(subtract()).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(subtract(10.5, 3.5)).toBe(7);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('should multiply multiple numbers', () => {
      expect(multiply(4, 7, 2)).toBe(56);
    });

    test('should handle negative numbers', () => {
      expect(multiply(-5, 3)).toBe(-15);
    });

    test('should handle two negative numbers', () => {
      expect(multiply(-5, -3)).toBe(15);
    });

    test('should return 0 when multiplying by zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });

    test('should return 1 for no arguments', () => {
      expect(multiply()).toBe(1);
    });

    test('should handle decimal numbers', () => {
      expect(multiply(2.5, 4)).toBe(10);
    });

    test('should handle fractional results', () => {
      expect(multiply(0.1, 0.1)).toBeCloseTo(0.01);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('should divide multiple numbers', () => {
      expect(divide(100, 2, 5)).toBe(10);
    });

    test('should handle negative dividend', () => {
      expect(divide(-20, 5)).toBe(-4);
    });

    test('should handle negative divisor', () => {
      expect(divide(20, -5)).toBe(-4);
    });

    test('should handle two negative numbers', () => {
      expect(divide(-20, -5)).toBe(4);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(20, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when any divisor is zero', () => {
      expect(() => divide(100, 5, 0)).toThrow('Cannot divide by zero');
    });

    test('should handle decimal division', () => {
      expect(divide(10, 2.5)).toBe(4);
    });

    test('should handle result with decimals', () => {
      expect(divide(7, 2)).toBeCloseTo(3.5);
    });

    test('should return 0 for no arguments', () => {
      expect(divide()).toBe(0);
    });

    test('should handle division resulting in fraction', () => {
      expect(divide(1, 3)).toBeCloseTo(0.333, 2);
    });
  });

  describe('Edge Cases', () => {
    test('should handle very small numbers', () => {
      expect(add(0.0001, 0.0002)).toBeCloseTo(0.0003);
    });

    test('should handle very large numbers', () => {
      expect(multiply(1000000, 1000000)).toBe(1000000000000);
    });

    test('should handle mixed positive and negative operations', () => {
      expect(add(5, -3, 2, -1)).toBe(3);
    });

    test('should maintain precision in calculations', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe('Integration Tests', () => {
    test('should perform calculation: 2 + 3 = 5', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should perform calculation: 10 - 4 = 6', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('should perform calculation: 45 * 2 = 90', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('should perform calculation: 20 / 5 = 4', () => {
      expect(divide(20, 5)).toBe(4);
    });
  });
});
