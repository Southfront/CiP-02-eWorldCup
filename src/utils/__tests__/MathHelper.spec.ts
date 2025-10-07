import { combinations, isEven, positiveModulo } from '../';

describe('Math Utility Functions', () => {
  describe('isEven', () => {
    it('should return true for even numbers', () => {
      expect(isEven(0)).toBe(true);
      expect(isEven(2)).toBe(true);
      expect(isEven(100)).toBe(true);
      expect(isEven(-4)).toBe(true);
    });

    it('should return false for odd numbers', () => {
      expect(isEven(1)).toBe(false);
      expect(isEven(3)).toBe(false);
      expect(isEven(99)).toBe(false);
      expect(isEven(-5)).toBe(false);
    });
  });

  describe('combinations', () => {
    it('should calculate C(n,2) correctly', () => {
      expect(combinations(2)).toBe(1); // C(2,2) = 1
      expect(combinations(4)).toBe(6); // C(4,2) = 6
      expect(combinations(6)).toBe(15); // C(6,2) = 15
      expect(combinations(10)).toBe(45); // C(10,2) = 45
      expect(combinations(20)).toBe(190); // C(20,2) = 190
    });

    it('should return 0 for n < 2', () => {
      expect(combinations(0)).toBe(0);
      expect(combinations(1)).toBe(0);
    });
  });

  describe('positiveModulo', () => {
    it('should return positive modulo for positive numbers', () => {
      expect(positiveModulo(5, 3)).toBe(2);
      expect(positiveModulo(10, 7)).toBe(3);
    });

    it('should return positive modulo for negative numbers', () => {
      expect(positiveModulo(-1, 5)).toBe(4);
      expect(positiveModulo(-3, 5)).toBe(2);
      expect(positiveModulo(-10, 7)).toBe(4);
    });

    it('should return 0 when dividend is divisible', () => {
      expect(positiveModulo(10, 5)).toBe(0);
      expect(positiveModulo(0, 5)).toBe(0);
    });
  });
});
