import { RankingCheckOptions, RankingResult } from './models/types';
import { GoogleSearchService } from './services/google-search';
import { StorageService } from './services/storage';
import { logger } from './utils/logger';

/**
 * Main SEO Ranking Checker
 */
export class RankingChecker {
  private searchService: GoogleSearchService;
  private storageService: StorageService;

  constructor(searchDelay: number = 2000, dataDir: string = './data') {
    this.searchService = new GoogleSearchService(searchDelay);
    this.storageService = new StorageService({ dataDir });
  }

  /**
   * Initialize the checker
   */
  async initialize(): Promise<void> {
    await this.storageService.initialize();
  }

  /**
   * Check ranking for a keyword and target URL
   */
  async checkRanking(options: RankingCheckOptions): Promise<RankingResult> {
    const {
      keyword,
      targetUrl,
      maxResults = 100,
      countryCode = 'us',
      languageCode = 'en',
    } = options;

    logger.info(`Checking ranking for "${keyword}" - ${targetUrl}`);

    try {
      // Perform search
      const searchResults = await this.searchService.search(
        keyword,
        maxResults,
        countryCode,
        languageCode
      );

      // Find target URL in results
      let position: number | null = null;
      for (const result of searchResults) {
        if (this.urlMatches(result.url, targetUrl)) {
          position = result.position;
          break;
        }
      }

      const rankingResult: RankingResult = {
        keyword,
        targetUrl,
        position,
        foundAt: new Date(),
        totalResults: searchResults.length,
        searchResults,
      };

      // Save result
      await this.storageService.saveRanking(rankingResult);

      if (position) {
        logger.info(`Found ${targetUrl} at position ${position} for "${keyword}"`);
      } else {
        logger.warn(`${targetUrl} not found in top ${maxResults} results for "${keyword}"`);
      }

      return rankingResult;
    } catch (error) {
      logger.error('Error checking ranking:', error);
      throw error;
    }
  }

  /**
   * Get historical rankings
   */
  async getHistory(keyword: string, targetUrl: string) {
    return await this.storageService.loadRankings(keyword, targetUrl);
  }

  /**
   * Check if URLs match (handles variations)
   */
  private urlMatches(url1: string, url2: string): boolean {
    const normalize = (url: string) => {
      return url
        .replace(/^https?:\/\//, '')
        .replace(/^www\./, '')
        .replace(/\/$/, '')
        .toLowerCase();
    };

    return normalize(url1).includes(normalize(url2)) ||
           normalize(url2).includes(normalize(url1));
  }
}

/**
 * Convenience function to check a single ranking
 */
export async function checkRanking(options: RankingCheckOptions): Promise<RankingResult> {
  const checker = new RankingChecker();
  await checker.initialize();
  return await checker.checkRanking(options);
}
