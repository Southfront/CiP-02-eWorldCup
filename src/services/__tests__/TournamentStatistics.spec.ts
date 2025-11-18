import { TournamentStatistics } from '../../services/TournamentStatistics';

describe('TournamentStatistics', () => {
  let statistics: TournamentStatistics;

  beforeEach(() => {
    statistics = new TournamentStatistics();
  });

  describe('getMaxRounds', () => {
    it('should return n-1 for valid player counts', () => {
      expect(statistics.getMaxRounds(2)).toBe(1);
      expect(statistics.getMaxRounds(4)).toBe(3);
      expect(statistics.getMaxRounds(6)).toBe(5);
      expect(statistics.getMaxRounds(10)).toBe(9);
      expect(statistics.getMaxRounds(20)).toBe(19);
    });

    it('should throw error for invalid player counts', () => {
      expect(() => statistics.getMaxRounds(1)).toThrow(
        'Player count must be at least 2',
      );
      expect(() => statistics.getMaxRounds(3)).toThrow(
        'Player count must be even',
      );
      expect(() => statistics.getMaxRounds(5)).toThrow(
        'Player count must be even',
      );
    });
  });

  describe('getRemainingPairs', () => {
    it('should calculate remaining pairs correctly', () => {
      // For 6 players: total pairs = 15, after 2 rounds (6 pairs), remaining = 9
      expect(statistics.getRemainingPairs(6, 0)).toBe(15);
      expect(statistics.getRemainingPairs(6, 2)).toBe(9);
      expect(statistics.getRemainingPairs(6, 5)).toBe(0);

      // For 10 players: total pairs = 45, after 3 rounds (15 pairs), remaining = 30
      expect(statistics.getRemainingPairs(10, 0)).toBe(45);
      expect(statistics.getRemainingPairs(10, 3)).toBe(30);
      expect(statistics.getRemainingPairs(10, 9)).toBe(0);
    });

    it('should throw error for invalid inputs', () => {
      expect(() => statistics.getRemainingPairs(3, 0)).toThrow(
        'Player count must be even',
      );
      expect(() => statistics.getRemainingPairs(6, -1)).toThrow(
        'Completed rounds cannot be negative',
      );
      expect(() => statistics.getRemainingPairs(6, 6)).toThrow(
        'Completed rounds cannot exceed 5',
      );
    });
  });

  describe('large numbers', () => {
    it('should handle large tournaments efficiently', () => {
      const n = 1000;
      expect(statistics.getMaxRounds(n)).toBe(999);

      const totalPairs = (n * (n - 1)) / 2; // 499,500
      const afterHalfRounds = statistics.getRemainingPairs(n, 500);
      expect(afterHalfRounds).toBe(totalPairs - 500 * (n / 2));
    });
  });
});
