import axios from 'axios';
import * as cheerio from 'cheerio';
import { SearchResult } from '../models/types';
import { logger } from '../utils/logger';

/**
 * Google Search Service
 * Performs Google searches and extracts ranking information
 */
export class GoogleSearchService {
  private delay: number;

  constructor(delay: number = 2000) {
    this.delay = delay;
  }

  /**
   * Search Google for a keyword and extract search results
   */
  async search(
    keyword: string,
    maxResults: number = 100,
    countryCode: string = 'us',
    languageCode: string = 'en'
  ): Promise<SearchResult[]> {
    logger.info(`Searching Google for keyword: "${keyword}"`);

    const results: SearchResult[] = [];
    let position = 1;

    try {
      // Note: This is a basic implementation. For production use,
      // consider using Google Custom Search API or similar services
      const searchUrl = this.buildSearchUrl(keyword, countryCode, languageCode);

      logger.debug(`Search URL: ${searchUrl}`);

      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      const $ = cheerio.load(response.data);

      // Extract search results
      $('.g').each((index, element) => {
        if (position > maxResults) return false;

        const linkElement = $(element).find('a').first();
        const url = linkElement.attr('href');
        const title = $(element).find('h3').first().text();
        const description = $(element).find('.VwiC3b').first().text();

        if (url && title) {
          results.push({
            position: position++,
            url,
            title,
            description: description || '',
          });
        }
      });

      logger.info(`Found ${results.length} search results`);

      // Add delay to avoid rate limiting
      await this.sleep(this.delay);

      return results;
    } catch (error) {
      logger.error('Error searching Google:', error);
      throw new Error(`Failed to search Google: ${error}`);
    }
  }

  /**
   * Build Google search URL with parameters
   */
  private buildSearchUrl(
    keyword: string,
    countryCode: string,
    languageCode: string
  ): string {
    const params = new URLSearchParams({
      q: keyword,
      gl: countryCode,
      hl: languageCode,
      num: '100',
    });

    return `https://www.google.com/search?${params.toString()}`;
  }

  /**
   * Sleep utility for rate limiting
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
