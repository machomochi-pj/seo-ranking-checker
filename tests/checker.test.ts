import { RankingChecker } from '../src/checker';
import { RankingCheckOptions } from '../src/models/types';

describe('RankingChecker', () => {
  let checker: RankingChecker;

  beforeEach(() => {
    checker = new RankingChecker(0, './test-data');
  });

  describe('initialization', () => {
    it('should initialize successfully', async () => {
      await expect(checker.initialize()).resolves.not.toThrow();
    });
  });

  describe('checkRanking', () => {
    it('should check ranking for a keyword', async () => {
      const options: RankingCheckOptions = {
        keyword: 'test keyword',
        targetUrl: 'https://example.com',
        maxResults: 10,
      };

      // Note: This test will make actual HTTP requests
      // Consider mocking the GoogleSearchService for unit tests
      const result = await checker.checkRanking(options);

      expect(result).toHaveProperty('keyword', options.keyword);
      expect(result).toHaveProperty('targetUrl', options.targetUrl);
      expect(result).toHaveProperty('position');
      expect(result).toHaveProperty('foundAt');
      expect(result).toHaveProperty('totalResults');
      expect(result).toHaveProperty('searchResults');
    }, 30000); // Increase timeout for HTTP requests
  });

  describe('getHistory', () => {
    it('should return null for non-existent history', async () => {
      const history = await checker.getHistory('nonexistent', 'https://example.com');
      expect(history).toBeNull();
    });
  });
});
