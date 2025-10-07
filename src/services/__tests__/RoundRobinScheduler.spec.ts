import { Player } from '../../types/Player';
import { PlayerRepository } from '../../services/PlayerRepository';
import { RoundRobinScheduler } from '../../services/RoundRobinScheduler';

describe('RoundRobinScheduler', () => {
  const createPlayers = (count: number): Player[] => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `Player${String(i + 1)}`,
    }));
  };

  describe('constructor validation', () => {
    it('should throw error for odd number of players', () => {
      const players = createPlayers(5);
      const repo = new PlayerRepository(players);
      expect(() => new RoundRobinScheduler(repo)).toThrow(
        'Tournament requires an even number of players',
      );
    });

    it('should throw error for less than 2 players', () => {
      const repo = new PlayerRepository([{ id: 1, name: 'Alice' }]);
      expect(() => new RoundRobinScheduler(repo)).toThrow(
        'Tournament requires at least 2 players',
      );
    });

    it('should create scheduler for valid player count', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);
      expect(scheduler).toBeDefined();
    });
  });

  describe('getRoundMatches', () => {
    it('should generate correct number of matches per round', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      const matches = scheduler.getRoundMatches(1);
      expect(matches).toHaveLength(3); // 6 players = 3 matches per round
    });

    it('should throw error for invalid round number', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      expect(() => scheduler.getRoundMatches(0)).toThrow(
        'Round must be between 1 and 5',
      );
      expect(() => scheduler.getRoundMatches(6)).toThrow(
        'Round must be between 1 and 5',
      );
    });

    it('should ensure no player plays against themselves', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      for (let round = 1; round <= 5; round++) {
        const matches = scheduler.getRoundMatches(round);
        matches.forEach((match) => {
          expect(match.player1.id).not.toBe(match.player2.id);
        });
      }
    });

    it('should ensure all players play in each round', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      for (let round = 1; round <= 5; round++) {
        const matches = scheduler.getRoundMatches(round);
        const playerIds = new Set<number>();

        matches.forEach((match) => {
          playerIds.add(match.player1.id);
          playerIds.add(match.player2.id);
        });

        expect(playerIds.size).toBe(6); // All 6 players should play
      }
    });

    it('should ensure no pair repeats across all rounds', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      const seenPairs = new Set<string>();

      for (let round = 1; round <= 5; round++) {
        const matches = scheduler.getRoundMatches(round);

        matches.forEach((match) => {
          const id1 = Math.min(match.player1.id, match.player2.id);
          const id2 = Math.max(match.player1.id, match.player2.id);
          const pairKey = `${String(id1)}-${String(id2)}`;

          expect(seenPairs.has(pairKey)).toBe(false);
          seenPairs.add(pairKey);
        });
      }

      // Total unique pairs should be C(6,2) = 15
      expect(seenPairs.size).toBe(15);
    });

    it('should work for different tournament sizes', () => {
      [4, 8, 10, 20].forEach((playerCount) => {
        const players = createPlayers(playerCount);
        const repo = new PlayerRepository(players);
        const scheduler = new RoundRobinScheduler(repo);

        const seenPairs = new Set<string>();
        const maxRounds = playerCount - 1;

        for (let round = 1; round <= maxRounds; round++) {
          const matches = scheduler.getRoundMatches(round);
          expect(matches).toHaveLength(playerCount / 2);

          matches.forEach((match) => {
            const id1 = Math.min(match.player1.id, match.player2.id);
            const id2 = Math.max(match.player1.id, match.player2.id);
            const pairKey = `${String(id1)}-${String(id2)}`;
            seenPairs.add(pairKey);
          });
        }

        const expectedPairs = (playerCount * (playerCount - 1)) / 2;
        expect(seenPairs.size).toBe(expectedPairs);
      });
    });
  });

  describe('getOpponentIndex', () => {
    it('should return correct opponent for player 0', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      // Player 0 should have different opponents in each round
      const opponents = new Set<number>();
      for (let round = 1; round <= 5; round++) {
        const opponentIndex = scheduler.getOpponentIndex(0, round);
        opponents.add(opponentIndex);
      }

      expect(opponents.size).toBe(5); // Player 0 should face 5 different opponents
    });

    it('should match getRoundMatches results', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      for (let round = 1; round <= 5; round++) {
        const matches = scheduler.getRoundMatches(round);

        // Verify each player's opponent matches
        for (let i = 0; i < 6; i++) {
          const opponentIndex = scheduler.getOpponentIndex(i, round);

          // Find the match containing player i
          const match = matches.find(
            (m) => m.player1.id === i + 1 || m.player2.id === i + 1,
          );

          expect(match).toBeDefined();

          if (!match) {
            throw new Error('Match not found');
          }

          const actualOpponentId =
            match.player1.id === i + 1 ? match.player2.id : match.player1.id;

          expect(actualOpponentId).toBe(opponentIndex + 1);
        }
      }
    });

    it('should throw error for invalid player index', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      expect(() => scheduler.getOpponentIndex(-1, 1)).toThrow(
        'Player index must be between 0 and 5',
      );
      expect(() => scheduler.getOpponentIndex(6, 1)).toThrow(
        'Player index must be between 0 and 5',
      );
    });

    it('should throw error for invalid round', () => {
      const players = createPlayers(6);
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      expect(() => scheduler.getOpponentIndex(0, 0)).toThrow(
        'Round must be between 1 and 5',
      );
      expect(() => scheduler.getOpponentIndex(0, 6)).toThrow(
        'Round must be between 1 and 5',
      );
    });
  });

  describe('specific test case from assignment', () => {
    it('should handle the example with 6 players, round 2', () => {
      const players: Player[] = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
        { id: 4, name: 'Diana' },
        { id: 5, name: 'Ethan' },
        { id: 6, name: 'Fiona' },
      ];
      const repo = new PlayerRepository(players);
      const scheduler = new RoundRobinScheduler(repo);

      const matches = scheduler.getRoundMatches(2);

      expect(matches).toHaveLength(3);

      // Convert to set of pairs for easier validation
      const pairs = new Set(
        matches.map((m) => {
          const names = [m.player1.name, m.player2.name].sort();
          return `${names[0]}-${names[1]}`;
        }),
      );

      // The specific pairs can vary based on algorithm implementation,
      // but should be valid and unique
      expect(pairs.size).toBe(3);
    });
  });
});
