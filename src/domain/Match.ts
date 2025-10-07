import { Player } from '../types/Player';

/**
 * Represents a match between two players
 */
export class Match {
  constructor(
    public readonly player1: Player,
    public readonly player2: Player,
  ) {
    if (player1.id === player2.id) {
      throw new Error('A player cannot play against themselves');
    }
  }

  /**
   * Returns a formatted string representation of the match
   */
  toString(): string {
    return `${this.player1.name} vs ${this.player2.name}`;
  }
}
