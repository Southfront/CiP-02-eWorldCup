import playersData from './data/players.json';
import { Player } from './types/Player';
import { PlayerRepository } from './services/PlayerRepository';
import { RoundRobinScheduler } from './services/RoundRobinScheduler';
import { TournamentStatistics } from './services/TournamentStatistics';

/**
 * Main application demonstrating the eWorldCup tournament system
 */
class TournamentApp {
  private playerRepository: PlayerRepository;
  private scheduler: RoundRobinScheduler;
  private statistics: TournamentStatistics;

  constructor(players: Player[]) {
    this.playerRepository = new PlayerRepository(players);
    this.scheduler = new RoundRobinScheduler(this.playerRepository);
    this.statistics = new TournamentStatistics();
  }

  runPartOne(round: number): void {
    console.log('\n--- DEL 1: Runda Matchningar ---');
    console.log(
      `Antal deltagare: ${String(this.playerRepository.getPlayerCount())}`,
    );
    console.log(`Runda: ${String(round)}\n`);

    const matches = this.scheduler.getRoundMatches(round);

    matches.forEach((match) => {
      console.log(match.toString());
    });
  }

  runPartTwo(): void {
    console.log('\n--- DEL 2: Turneringsstatistik ---n');

    const n = this.playerRepository.getPlayerCount();

    // 2.1: Max antal rundor
    const maxRounds = this.statistics.getMaxRounds(n);
    console.log(
      `1. Max antal rundor för ${String(n)} deltagare: ${String(maxRounds)}`,
    );

    // 2.2: Återstående par efter D rundor
    const completedRounds = 3;
    const remainingPairs = this.statistics.getRemainingPairs(
      n,
      completedRounds,
    );
    console.log(
      `2. Återstående par efter ${String(completedRounds)} rundor: ${String(remainingPairs)}`,
    );

    // 2.3: Direktfråga - vem möter spelare i i runda d?
    const playerIndex = 4; // Ethan (0-indexed)
    const round = 2;
    const opponentIndex = this.scheduler.getOpponentIndex(playerIndex, round);

    const player = this.playerRepository.getPlayer(playerIndex);
    const opponent = this.playerRepository.getPlayer(opponentIndex);

    console.log(
      `3. Direktfråga - Spelare ${String(playerIndex)} (${player.name}) möter i runda ${String(round)}: ${opponent.name}`,
    );
  }

  /**
   * Demonstrates all tournament rounds
   */
  showAllRounds(): void {
    console.log('\n--- ALLA RUNDOR ---\n');

    const maxRounds = this.statistics.getMaxRounds(
      this.playerRepository.getPlayerCount(),
    );

    for (let round = 1; round <= maxRounds; round++) {
      console.log(`Runda ${String(round)}:`);
      const matches = this.scheduler.getRoundMatches(round);
      matches.forEach((match) => {
        console.log(`  ${match.toString()}`);
      });
    }
  }
}

const main = () => {
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║         eWorldCup Tournament System  v1.0                 ║');
  console.log('║         Round-Robin Scheduler                             ║');
  console.log('╚═══════════════════════════════════════════════════════════╝');

  try {
    // Use first 6 players for part 1 example
    const smallTournament = new TournamentApp(
      playersData.slice(0, 6) as Player[],
    );
    smallTournament.runPartOne(2);

    // Show all rounds for 6 players
    console.log('\n' + '='.repeat(60));
    smallTournament.showAllRounds();

    // Use first 10 players for part 2 example
    const mediumTournament = new TournamentApp(
      playersData.slice(0, 10) as Player[],
    );
    mediumTournament.runPartTwo();
  } catch (error) {
    console.error('❌ Fel:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
};

main();
