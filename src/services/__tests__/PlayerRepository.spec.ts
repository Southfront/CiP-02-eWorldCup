import { Player } from '../../types/Player';
import { PlayerRepository } from '../../services/PlayerRepository';

describe('PlayerRepository', () => {
  const players: Player[] = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
    { id: 4, name: 'Diana' },
  ];

  it('should create repository with players', () => {
    const repo = new PlayerRepository(players);
    expect(repo.getPlayerCount()).toBe(4);
  });

  it('should throw error for empty player list', () => {
    expect(() => new PlayerRepository([])).toThrow(
      'Player list cannot be empty',
    );
  });

  it('should get player by index', () => {
    const repo = new PlayerRepository(players);
    const player = repo.getPlayer(0);
    expect(player.id).toBe(1);
    expect(player.name).toBe('Alice');
  });

  it('should throw error for invalid index', () => {
    const repo = new PlayerRepository(players);
    expect(() => repo.getPlayer(-1)).toThrow('Player index -1 is out of range');
    expect(() => repo.getPlayer(4)).toThrow('Player index 4 is out of range');
  });
});
