/**
 * Interface for tournament statistics calculations
 */
export interface IStatistics {
  /**
   * Calculates the maximum number of rounds for a given player count
   * @param playerCount The number of players
   * @returns The maximum number of rounds
   */
  getMaxRounds(playerCount: number): number;

  /**
   * Calculates how many unique pairs have not yet played after D rounds
   * @param playerCount The number of players
   * @param completedRounds The number of completed rounds
   * @returns The number of remaining pairs
   */
  getRemainingPairs(playerCount: number, completedRounds: number): number;
}
