import * as fs from 'fs/promises';
import * as path from 'path';
import { RankingResult, HistoricalRanking, StorageOptions } from '../models/types';
import { logger } from '../utils/logger';

/**
 * Storage Service
 * Handles persistence of ranking data
 */
export class StorageService {
  private dataDir: string;

  constructor(options: StorageOptions) {
    this.dataDir = options.dataDir;
  }

  /**
   * Initialize storage directory
   */
  async initialize(): Promise<void> {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      logger.info(`Storage initialized at ${this.dataDir}`);
    } catch (error) {
      logger.error('Error initializing storage:', error);
      throw error;
    }
  }

  /**
   * Save ranking result
   */
  async saveRanking(result: RankingResult): Promise<void> {
    const fileName = this.generateFileName(result.keyword, result.targetUrl);
    const filePath = path.join(this.dataDir, fileName);

    try {
      // Load existing data if available
      let historical: HistoricalRanking;

      try {
        const existing = await fs.readFile(filePath, 'utf-8');
        historical = JSON.parse(existing);
      } catch {
        // File doesn't exist, create new historical record
        historical = {
          keyword: result.keyword,
          targetUrl: result.targetUrl,
          rankings: [],
        };
      }

      // Add new ranking
      historical.rankings.push({
        date: result.foundAt,
        position: result.position,
      });

      // Save updated data
      await fs.writeFile(filePath, JSON.stringify(historical, null, 2));
      logger.info(`Ranking saved to ${filePath}`);
    } catch (error) {
      logger.error('Error saving ranking:', error);
      throw error;
    }
  }

  /**
   * Load historical rankings
   */
  async loadRankings(keyword: string, targetUrl: string): Promise<HistoricalRanking | null> {
    const fileName = this.generateFileName(keyword, targetUrl);
    const filePath = path.join(this.dataDir, fileName);

    try {
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      logger.warn(`No historical data found for ${keyword} - ${targetUrl}`);
      return null;
    }
  }

  /**
   * Generate consistent file name from keyword and URL
   */
  private generateFileName(keyword: string, targetUrl: string): string {
    const sanitized = `${keyword}_${targetUrl}`
      .replace(/[^a-z0-9]/gi, '_')
      .toLowerCase();
    return `${sanitized}.json`;
  }
}
