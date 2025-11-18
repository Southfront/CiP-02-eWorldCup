import { Match } from '../../domain/Match';

/**
 * Interface for tournament scheduling algorithms
 */
export interface IScheduler {
  /**
   * Gets the opponent index for a specific player in a specific round
   * @param playerIndex The player's index (0-indexed)
   * @param round The round number (1-indexed)
   * @returns The opponent's index
   */
  getOpponentIndex(playerIndex: number, round: number): number;

  /**
   * Gets all matches for a specific round
   * @param round The round number (1-indexed)
   * @returns Array of matches for the round
   */
  getRoundMatches(round: number): Match[];
}
