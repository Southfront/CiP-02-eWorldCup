import { Player } from '../../types/Player';

/**
 * Interface for player data access
 */
export interface IPlayerRepository {
  /**
   * Gets a player by their index
   * @param index The player's index (0-indexed)
   * @returns The player
   */
  getPlayer(index: number): Player;

  /**
   * Gets the total number of players
   * @returns The player count
   */
  getPlayerCount(): number;
}
