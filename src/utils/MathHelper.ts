/**
 * Calculates the number of unique pairs from n items (n choose 2)
 * Formula: C(n,2) = n * (n-1) / 2
 */
export function combinations(n: number): number {
  if (n < 2) {
    return 0;
  }
  return (n * (n - 1)) / 2;
}

/**
 * Checks if a number is even
 */
export function isEven(n: number): boolean {
  return n % 2 === 0;
}

/**
 * Performs a modulo operation that always returns a positive result
 * Useful for circular array calculations
 */
export function positiveModulo(dividend: number, divisor: number): number {
  return ((dividend % divisor) + divisor) % divisor;
}
