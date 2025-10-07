import { Player } from '../types/Player';
import { IPlayerRepository } from './types/IPlayerRepository';

/**
 * Repository for managing player data
 */
export class PlayerRepository implements IPlayerRepository {
  private players: Player[];

  constructor(players: Player[]) {
    if (players.length === 0) {
      throw new Error('Player list cannot be empty');
    }
    this.players = [...players];
  }

  /**
   * Gets a player by index
   */
  getPlayer(index: number): Player {
    if (index < 0 || index >= this.players.length) {
      throw new Error(
        `Player index ${String(index)} is out of range (0-${String(this.players.length - 1)})`,
      );
    }
    return this.players[index];
  }

  /**
   * Gets the total number of players
   */
  getPlayerCount(): number {
    return this.players.length;
  }
}
