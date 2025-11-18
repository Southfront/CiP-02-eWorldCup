import { Match } from '../domain/Match';
import { isEven, positiveModulo } from '../utils';
import { IPlayerRepository } from './types/IPlayerRepository';
import { IScheduler } from './types/IScheduler';

/**
 * Round-robin tournament scheduler using the polygon method
 *
 * Algorithm:
 * - Player 0 is fixed in position
 * - Other players rotate around player 0
 * - For each round, pairs are formed by matching players across the circle
 */
export class RoundRobinScheduler implements IScheduler {
  private readonly maxRounds: number;
  private readonly playerCount: number;

  constructor(private readonly playerRepository: IPlayerRepository) {
    this.playerCount = playerRepository.getPlayerCount();
    this.validatePlayerCount();
    this.maxRounds = this.playerCount - 1;
  }

  /**
   * Gets the opponent index for a specific player in a specific round
   *
   * Algorithm:
   * - Player 0 is fixed at the top
   * - Players 1 to n-1 rotate clockwise each round
   * - Pairs are formed by matching positions across the circle diameter
   */
  getOpponentIndex(playerIndex: number, round: number): number {
    this.validatePlayerIndex(playerIndex);
    this.validateRound(round);

    const n = this.playerCount;
    const r = round - 1; // 0-indexed round

    // Calculate position in the current round for playerIndex
    // Player 0 stays fixed, others rotate
    let position: number;
    if (playerIndex === 0) {
      position = 0;
    } else {
      // Rotating players: position = (originalIndex - round) mod (n-1), then add 1 for player 0
      position = positiveModulo(playerIndex - 1 - r, n - 1) + 1;
    }

    // Calculate opponent position (opposite side of circle)
    const opponentPosition = n - 1 - position;

    // Find which player is at opponentPosition in this round
    if (opponentPosition === 0) {
      return 0; // Player 0 is always at position 0
    }

    // For rotating positions, reverse the rotation formula
    // If position p has player x, then: p = ((x - 1 - r) mod (n-1)) + 1
    // Solving for x: x = ((p - 1 + r) mod (n-1)) + 1
    const opponent = positiveModulo(opponentPosition - 1 + r, n - 1) + 1;

    return opponent;
  }

  /**
   * Gets all matches for a specific round
   */
  getRoundMatches(round: number): Match[] {
    this.validateRound(round);

    const matches: Match[] = [];
    const paired = new Set<number>();

    for (let i = 0; i < this.playerCount; i++) {
      if (paired.has(i)) continue;

      const opponentIndex = this.getOpponentIndex(i, round);

      if (paired.has(opponentIndex)) continue;

      const player1 = this.playerRepository.getPlayer(i);
      const player2 = this.playerRepository.getPlayer(opponentIndex);

      matches.push(new Match(player1, player2));
      paired.add(i);
      paired.add(opponentIndex);
    }

    return matches;
  }

  /**
   * Validates that the player count is even and at least 2
   */
  private validatePlayerCount(): void {
    if (this.playerCount < 2) {
      throw new Error('Tournament requires at least 2 players');
    }
    if (!isEven(this.playerCount)) {
      throw new Error('Tournament requires an even number of players');
    }
  }

  /**
   * Validates that a player index is within valid range
   */
  private validatePlayerIndex(index: number): void {
    if (index < 0 || index >= this.playerCount) {
      throw new Error(
        `Player index must be between 0 and ${String(this.playerCount - 1)}, got ${String(index)}`,
      );
    }
  }

  /**
   * Validates that a round number is within valid range
   */
  private validateRound(round: number): void {
    if (round < 1 || round > this.maxRounds) {
      throw new Error(
        `Round must be between 1 and ${String(this.maxRounds)}, got ${String(round)}`,
      );
    }
  }
}
