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

  /**
   * Part 1: Generate matches for a specific round
   */
  runPartOne(round: number): void {
    console.log('\n=== DEL 1: Runda Matchningar ===');
    console.log(
      `Antal deltagare: ${String(this.playerRepository.getPlayerCount())}`,
    );
    console.log(`Runda: ${String(round)}\n`);

    const matches = this.scheduler.getRoundMatches(round);

    matches.forEach((match) => {
      console.log(match.toString());
    });
  }

  /**
   * Part 2: Answer tournament queries efficiently
   */
  runPartTwo(): void {
    console.log('\n=== DEL 2: Turneringsstatistik ===\n');

    const n = this.playerRepository.getPlayerCount();

    // Query 1: Max antal rundor
    const maxRounds = this.statistics.getMaxRounds(n);
    console.log(
      `1. Max antal rundor för ${String(n)} deltagare: ${String(maxRounds)}`,
    );

    // Query 2: Återstående par efter D rundor
    const completedRounds = 3;
    const remainingPairs = this.statistics.getRemainingPairs(
      n,
      completedRounds,
    );
    console.log(
      `2. Återstående par efter ${String(completedRounds)} rundor: ${String(remainingPairs)}`,
    );

    // Query 3: Direktfråga - vem möter spelare i i runda d?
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
    console.log('\n=== ALLA RUNDOR ===\n');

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

// ============================================================================
// MAIN EXECUTION
// ============================================================================

function main() {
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

    console.log('\n=== DEL 2 ===\n');

    // Test with 10^18 participants (1 quintillion!)
    const n = 1234567890123456; // 10^18
    const stats = new TournamentStatistics();

    console.log(`Turnering med ${n} deltagare:`);
    console.log(`2.1 - Max antal rundor: ${stats.getMaxRounds(n)}`);

    const totalPairs = (n * (n - 1)) / 2;
    console.log(`2.2 - Totalt antal unika par: ${totalPairs}`);

    const remainingAfter5 = stats.getRemainingPairs(n, 123456789012345);
    console.log(
      `2.3 - Återstående par efter 123456789012345 rundor: ${remainingAfter5}`,
    );
  } catch (error) {
    console.error('❌ Fel:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

// Run the application
main();
