import { combinations, isEven } from '../utils';
import { IStatistics } from './types/IStatistics';

/**
 * Calculates tournament statistics efficiently without generating full schedules
 */
export class TournamentStatistics implements IStatistics {
  /**
   * Calculates the maximum number of rounds
   * In a round-robin tournament, max rounds = n - 1
   * Part 2 - 1
   */
  getMaxRounds(playerCount: number): number {
    this.validatePlayerCount(playerCount);
    return playerCount - 1;
  }

  /**
   * Calculates remaining pairs after D rounds
   * Formula: Total pairs - Completed pairs
   *         = C(n,2) - D * (n/2)
   *         = n*(n-1)/2 - D*n/2
   * Part 2 - 2
   */
  getRemainingPairs(playerCount: number, completedRounds: number): number {
    this.validatePlayerCount(playerCount);
    this.validateCompletedRounds(playerCount, completedRounds);

    const totalPairs = combinations(playerCount);
    const pairsPerRound = playerCount / 2;
    const completedPairs = completedRounds * pairsPerRound;

    return totalPairs - completedPairs;
  }

  /**
   * Validates completed rounds
   */
  private validateCompletedRounds(
    playerCount: number,
    completedRounds: number,
  ): void {
    if (completedRounds < 0) {
      throw new Error('Completed rounds cannot be negative');
    }
    if (completedRounds > playerCount - 1) {
      throw new Error(
        `Completed rounds cannot exceed ${String(playerCount - 1)} (max rounds for ${String(playerCount)} players)`,
      );
    }
  }

  /**
   * Validates player count
   */
  private validatePlayerCount(playerCount: number): void {
    if (playerCount < 2) {
      throw new Error('Player count must be at least 2');
    }
    if (!isEven(playerCount)) {
      throw new Error('Player count must be even');
    }
  }
}
