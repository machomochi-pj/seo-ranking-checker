import * as dotenv from 'dotenv';
import { RankingChecker } from './checker';
import { logger } from './utils/logger';

// Load environment variables
dotenv.config();

/**
 * Main entry point
 */
async function main() {
  try {
    logger.info('Starting SEO Ranking Checker');

    // Initialize checker
    const checker = new RankingChecker(
      parseInt(process.env.GOOGLE_SEARCH_DELAY || '2000'),
      process.env.DATA_DIR || './data'
    );

    await checker.initialize();

    // Example usage
    const result = await checker.checkRanking({
      keyword: 'example keyword',
      targetUrl: 'https://example.com',
      maxResults: 100,
    });

    logger.info('Ranking check completed:');
    console.log(JSON.stringify(result, null, 2));

    // Get historical data
    const history = await checker.getHistory(result.keyword, result.targetUrl);
    if (history) {
      logger.info(`Historical rankings found: ${history.rankings.length} records`);
    }

  } catch (error) {
    logger.error('Application error:', error);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

// Export for use as library
export { RankingChecker, checkRanking } from './checker';
export * from './models/types';
