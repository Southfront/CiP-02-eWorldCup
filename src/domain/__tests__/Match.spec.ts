import { Match } from '../../domain/Match';
import { Player } from '../../types/Player';

describe('Match', () => {
  const player1: Player = { id: 1, name: 'Alice' };
  const player2: Player = { id: 2, name: 'Bob' };

  it('should create a match with two different players', () => {
    const match = new Match(player1, player2);
    expect(match.player1).toBe(player1);
    expect(match.player2).toBe(player2);
  });

  it('should throw error if player plays against themselves', () => {
    expect(() => new Match(player1, player1)).toThrow(
      'A player cannot play against themselves',
    );
  });

  it('should format match as string', () => {
    const match = new Match(player1, player2);
    expect(match.toString()).toBe('Alice vs Bob');
  });
});
