/**
 * Type definitions for SEO Ranking Checker
 */

export interface RankingCheckOptions {
  keyword: string;
  targetUrl: string;
  maxResults?: number;
  countryCode?: string;
  languageCode?: string;
}

export interface SearchResult {
  position: number;
  url: string;
  title: string;
  description: string;
}

export interface RankingResult {
  keyword: string;
  targetUrl: string;
  position: number | null;
  foundAt: Date;
  totalResults: number;
  searchResults: SearchResult[];
}

export interface HistoricalRanking {
  keyword: string;
  targetUrl: string;
  rankings: Array<{
    date: Date;
    position: number | null;
  }>;
}

export interface StorageOptions {
  dataDir: string;
}

export interface LoggerOptions {
  level: 'debug' | 'info' | 'warn' | 'error';
}
